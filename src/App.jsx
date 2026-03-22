import { useEffect, useRef, useState } from "react";
import { plants, promptIdeas } from "./data/knowledge";
import { answerQuestion } from "./lib/chatbot";

const STORAGE_KEY = "houseplant-doctor-chat";

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    text:
      "Welcome to Houseplant Doctor. Tell me the plant, the symptom, and what your care routine looks like, and I will help you narrow it down without generic fluff.",
    sources: ["Clinic intro"],
  },
];

function App() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return initialMessages;
    }

    try {
      return JSON.parse(saved);
    } catch {
      return initialMessages;
    }
  });
  const [input, setInput] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [error, setError] = useState("");
  const [diagnosisMode, setDiagnosisMode] = useState("AI if configured, clinic fallback otherwise");
  const scrollerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }
    scroller.scrollTop = scroller.scrollHeight;
  }, [messages, isReplying]);

  const submitPrompt = async (prompt) => {
    const value = prompt.trim();
    if (!value || isReplying) {
      return;
    }

    setError("");

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: value,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsReplying(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: value,
          history: messages.slice(-6).map((message) => ({
            role: message.role,
            text: message.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("AI endpoint unavailable");
      }

      const reply = await response.json();
      setDiagnosisMode(`AI diagnosis via ${reply.provider || "api"} (${reply.model || "model"})`);
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: reply.text,
          sources: reply.sources,
        },
      ]);
    } catch {
      const fallbackReply = answerQuestion(value);
      setDiagnosisMode("Clinic fallback mode");
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: fallbackReply.text,
          sources: fallbackReply.sources.concat("Local knowledge base"),
        },
      ]);
      setError(
        "The live AI route is not configured right now, so the app answered using the local plant clinic knowledge base.",
      );
    } finally {
      setIsReplying(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitPrompt(input);
  };

  const clearChat = () => {
    setMessages(initialMessages);
    setError("");
    setDiagnosisMode("AI if configured, clinic fallback otherwise");
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="page-shell">
      <div className="background-orb background-orb-left" />
      <div className="background-orb background-orb-right" />

      <main className="app-grid">
        <section className="hero-panel">
          <p className="eyebrow">Focused topic chatbot</p>
          <h1>Houseplant Doctor</h1>
          <p className="hero-copy">
            A narrow, symptom-first chatbot for indoor plant care. The product now
            supports a free-tier-friendly AI route through Groq, with the local
            clinic knowledge base used as a grounded fallback.
          </p>

          <div className="hero-card">
            <div>
              <p className="card-label">What it does well</p>
              <p className="card-value">
                Diagnoses common care issues, compares plant-specific warning
                signs, and steers the conversation toward useful details.
              </p>
            </div>
            <div>
              <p className="card-label">Current mode</p>
              <p className="card-value">{diagnosisMode}</p>
            </div>
          </div>

          <div className="prompt-bank">
            <p className="section-title">Try a prompt</p>
            <div className="chip-grid">
              {promptIdeas.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="prompt-chip"
                  onClick={() => submitPrompt(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="plant-strip">
            {plants.map((plant) => (
              <article key={plant.id} className="plant-card">
                <p className="plant-name">{plant.name}</p>
                <p className="plant-meta">{plant.light}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="chat-panel">
          <header className="chat-header">
            <div>
              <p className="section-title">Live diagnosis</p>
              <h2>Chat with the clinic</h2>
            </div>
            <button type="button" className="ghost-button" onClick={clearChat}>
              Reset chat
            </button>
          </header>

          <div ref={scrollerRef} className="chat-log">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`message message-${message.role}`}
              >
                <p className="message-role">
                  {message.role === "assistant" ? "Houseplant Doctor" : "You"}
                </p>
                <p className="message-text">{message.text}</p>
                {message.sources?.length ? (
                  <div className="source-row">
                    {message.sources.map((source) => (
                      <span key={source} className="source-pill">
                        {source}
                      </span>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}

            {isReplying ? (
              <article className="message message-assistant typing-message">
                <p className="message-role">Houseplant Doctor</p>
                <div className="typing-dots" aria-label="Bot is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </article>
            ) : null}
          </div>

          {error ? <p className="error-banner">{error}</p> : null}

          <form className="composer" onSubmit={handleSubmit}>
            <label className="composer-label" htmlFor="plant-input">
              Describe the plant, symptom, and your watering routine
            </label>
            <textarea
              id="plant-input"
              rows="4"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Example: My peace lily droops every few days and the leaf tips keep turning brown."
            />
            <div className="composer-actions">
              <p className="helper-copy">
                If a `GROQ_API_KEY` is configured on the server, replies come from the
                AI route. Otherwise the app falls back to the embedded plant clinic.
              </p>
              <button type="submit" className="primary-button" disabled={isReplying}>
                {isReplying ? "Diagnosing..." : "Ask the doctor"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
