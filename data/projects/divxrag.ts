import type { ProjectItem } from "../types";

const divxrag: ProjectItem = {
  number: "02",
  slug: "divxrag",
  title: "divxrag",
  subtitle: "AI × Full-Stack",
  // TODO: Add screenshot/demo media in public/images/ or public/videos/ when ready
  description:
    "Cloudflare-deployed PDF Q&A utility featuring client-side PDF parsing, chunking, embeddings, configurable top-K vector search, and streaming Gemini responses.",
  tags: ["TypeScript", "RAG", "Vector Search", "Gemini API", "Cloudflare"],
  color: "#10b981",
  link: "https://divxrag.divyanshus068.workers.dev/",
  linkLabel: "Live Site",
  links: [
    {
      label: "GitHub Repository",
      url: "https://github.com/divyanshu3020/divxrag",
    },
  ],
  span: "medium",
  caseStudy: {
    // 1. What I wanted to make
    objective:
      "I wanted to build a lightweight PDF Q&A utility where you can drop in a document and ask questions grounded directly in its content — without heavy server-side PDF ingestion.",

    // 2. Intro
    overview:
      "divxrag is a Retrieval-Augmented Generation (RAG) web app deployed on Cloudflare Workers. It splits the work cleanly between the browser (parsing and chunking) and retrieval + streaming generation powered by Google Gemini.",

    // 3. Tech stack & why
    stackChoices: [
      {
        name: "TypeScript",
        reason: "Type-safe data flow across parsing, chunking, retrieval, and streaming responses.",
      },
      {
        name: "Vector Search",
        reason: "Stores document embeddings and retrieves only the most relevant top-K chunks per query.",
      },
      {
        name: "Gemini API",
        reason: "Generates grounded, streaming answers from the retrieved context + system prompt.",
      },
      {
        name: "Cloudflare Workers",
        reason: "Fast edge deployment with minimal operational overhead.",
      },
    ],

    // 4. Compact step outline (add `note` only on steps that had something worth explaining/solving)
    steps: [
      {
        title: "Client-side PDF parsing",
        note: "Handled directly in the browser to keep ingestion lightweight and avoid uploading raw files just to extract text.",
      },
      {
        title: "Chunking extracted text",
      },
      {
        title: "Generating embeddings & saving to vector DB",
      },
      {
        title: "Converting the user query into an embedding",
      },
      {
        title: "Configurable top-K vector search",
        note: "Exposed top-K as a tunable parameter so retrieval breadth can be adjusted per question.",
      },
      {
        title: "Passing retrieved context + system prompt to Gemini",
      },
      {
        title: "Streaming the response into the chat UI",
        note: "Answers appear progressively as tokens arrive instead of blocking on the full generation.",
      },
    ],

    // 5. Result
    result:
      "Shipped a live, Cloudflare-deployed PDF Q&A app with configurable top-K retrieval and streaming Gemini answers. Open-source code and live deployment are linked on the right.",

    // Kept for backwards compatibility with any helper/schema consumers
    focus: [
      "Client-side PDF parsing and text chunking to keep document ingestion lightweight.",
      "Embedding generation paired with configurable top-K vector similarity search.",
      "Streaming Gemini responses so answers start appearing immediately.",
    ],
    architecture: [
      "Browser-side PDF extraction and chunking pipeline.",
      "Vector search layer with tunable top-K retrieval for answer grounding.",
      "Google Gemini API integration with streamed token output.",
      "Edge deployment on Cloudflare Workers.",
    ],
    flow: [
      "PDF Upload",
      "Client-Side Parsing & Chunking",
      "Embeddings",
      "Top-K Vector Search",
      "Streaming Gemini API",
      "Grounded Answer UI",
    ],
    verificationNote:
      "Live deployment on Cloudflare Workers and source repository are linked on the right. Formal retrieval evaluation metrics (recall@K, latency, token cost per query) have not been benchmarked yet.",
    role: "Full Stack & AI Engineer",
    category: "AI & Full-Stack",
  },
};

export default divxrag;
