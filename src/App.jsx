import { useState } from "react";
import "./App.css";

export default function App() {
  const [baseUrl, setBaseUrl] = useState("");
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file || !baseUrl) return;
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    setStatus("Uploading document...");
    try {
      const res = await fetch(`${baseUrl}/ingest`, {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      setStatus("Document indexed successfully");
    } catch {
      setStatus("Upload failed");
    }
    setLoading(false);
  };

  const handleAsk = async () => {
    if (!question || !baseUrl) return;
    setLoading(true);
    setStatus("Fetching answer...");
    try {
      const res = await fetch(`${baseUrl}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: question,
          top_k: 5
        })
      });
      const data = await res.json();
      setAnswer(JSON.stringify(data, null, 2));
      setStatus("Answer received");
    } catch {
      setStatus("Request failed");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>RAG Document Q&A</h1>

      <div className="card">
        <h2>Setup Instructions</h2>
        <ol>
          <li>Install Docker Desktop and start it.</li>
          <li>Clone the repository.</li>
          <li>Navigate to the assignment directory.</li>
          <li>Set your Groq API key in environment variables.</li>
          <li>Run docker compose up --build.</li>
          <li>Confirm the API is running at http://localhost:8000/docs.</li>
          <li>Enter the backend URL below.</li>
        </ol>
      </div>

      <div className="card">
        <h2>Backend URL</h2>
        <input
          type="text"
          placeholder="http://localhost:8000"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
        />
      </div>

      <div className="card">
        <h2>Upload Document</h2>
        <input
          type="file"
          accept=".pdf,.txt"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button onClick={handleUpload} disabled={loading}>
          Upload
        </button>
      </div>

      <div className="card">
        <h2>Ask Question</h2>
        <textarea
          placeholder="Enter your question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button onClick={handleAsk} disabled={loading}>
          Ask
        </button>
      </div>

      <div className="card">
        <h2>Answer</h2>
        <pre>{answer}</pre>
      </div>

      <div className="status">{status}</div>
    </div>
  );
}