# RAG Support Chatbot

A Node.js RAG (Retrieval-Augmented Generation) chatbot for customer support. It loads FAQ data, stores embeddings in LanceDB, and uses OpenAI GPT-3.5-turbo to answer questions about CloudSync, a fictional SaaS product.

## Features

- Retrieval-Augmented Generation for accurate, context-grounded answers
- Vector similarity search using LanceDB
- OpenAI text-embedding-3-small for embeddings
- GPT-3.5-turbo for natural language responses
- Clean, responsive chat UI
- Easy-to-update FAQ dataset

## Prerequisites

- Node.js 18+
- OpenAI API key

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/eldencodingv3/rag-support-chatbot-2.git
   cd rag-support-chatbot-2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Open http://localhost:3000 in your browser.

## Environment Variables

| Variable       | Required | Default | Description                  |
| -------------- | -------- | ------- | ---------------------------- |
| OPENAI_API_KEY | Yes      | —       | Your OpenAI API key          |
| PORT           | No       | 3000    | Port the server listens on   |

## Updating the FAQ Dataset

Edit `data/faqs.json` to add, remove, or modify FAQ entries. Each entry needs a `question` and `answer` field:

```json
{
  "question": "Your question here?",
  "answer": "The answer to the question."
}
```

Restart the server after making changes — the embeddings are regenerated on startup.

## Tech Stack

- **Runtime:** Node.js
- **Server:** Express.js
- **Vector Database:** LanceDB
- **Embeddings:** OpenAI text-embedding-3-small
- **Chat Model:** OpenAI GPT-3.5-turbo
- **Frontend:** Vanilla HTML/CSS/JavaScript

## Deployment (Railway)

1. Push the repo to GitHub.
2. Create a new project on [Railway](https://railway.app).
3. Connect the GitHub repository.
4. Add the `OPENAI_API_KEY` environment variable in Railway's settings.
5. Railway will auto-detect the Node.js project and run `npm start`.
