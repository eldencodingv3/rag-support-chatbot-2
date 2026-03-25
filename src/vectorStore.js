const lancedb = require("@lancedb/lancedb");
const path = require("path");

const DB_PATH = path.join(process.cwd(), ".lancedb");
const TABLE_NAME = "faqs";

let db = null;
let table = null;

/**
 * Initialize the vector store with FAQ data.
 * Creates or overwrites the "faqs" table in LanceDB.
 * @param {Array<{id: string, question: string, answer: string, text: string, vector: number[]}>} data
 */
async function initialize(data) {
  db = await lancedb.connect(DB_PATH);
  table = await db.createTable(TABLE_NAME, data, { mode: "overwrite" });
  console.log(`Vector store initialized with ${data.length} records`);
}

/**
 * Search the vector store for the most similar FAQ entries.
 * @param {number[]} queryVector - The embedding vector of the user's query
 * @param {number} limit - Number of results to return
 * @returns {Promise<Array>} Top matching records
 */
async function search(queryVector, limit = 3) {
  if (!table) {
    throw new Error("Vector store not initialized");
  }
  const results = await table.search(queryVector).limit(limit).toArray();
  return results;
}

module.exports = { initialize, search };
