const fs = require("fs");
const path = require("path");
const OpenAI = require("openai");
const { getEmbedding, getEmbeddings } = require("./embeddings");
const vectorStore = require("./vectorStore");

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

let initialized = false;

/**
 * Load FAQs, generate embeddings, and store in the vector database.
 */
async function initialize() {
  const faqPath = path.join(__dirname, "../data/faqs.json");
  const raw = fs.readFileSync(faqPath, "utf-8");
  const faqs = JSON.parse(raw);

  console.log(`Loaded ${faqs.length} FAQs, generating embeddings...`);

  const texts = faqs.map((faq) => `${faq.question} ${faq.answer}`);
  const embeddings = await getEmbeddings(texts);

  const records = faqs.map((faq, i) => ({
    id: String(i + 1),
    question: faq.question,
    answer: faq.answer,
    text: texts[i],
    vector: embeddings[i],
  }));

  await vectorStore.initialize(records);
  initialized = true;
  console.log("RAG pipeline initialized successfully");
}

/**
 * Query the RAG pipeline: embed the user message, retrieve relevant FAQs,
 * and generate a response using GPT-3.5-turbo.
 * @param {string} userMessage
 * @returns {Promise<string>} The chatbot's reply
 */
async function query(userMessage) {
  if (!initialized) {
    throw new Error("RAG pipeline not initialized");
  }

  const queryVector = await getEmbedding(userMessage);
  const results = await vectorStore.search(queryVector, 3);

  const context = results
    .map(
      (r, i) =>
        `FAQ ${i + 1}:\nQ: ${r.question}\nA: ${r.answer}`
    )
    .join("\n\n");

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: `You are a helpful customer support assistant for CloudSync, a cloud-based file synchronization and collaboration platform. Answer the user's question based on the following FAQ context. If the context doesn't contain relevant information, say you don't have that information and suggest contacting support.

Context:
${context}`,
      },
      {
        role: "user",
        content: userMessage,
      },
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  return response.choices[0].message.content;
}

module.exports = { initialize, query };
