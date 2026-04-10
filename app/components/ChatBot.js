"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

export default function ChatBot() {
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I am your AI assistant!", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [expanded, setExpanded] = useState(false); // ✅ added
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setExpanded(true); // ✅ EXPAND when user sends message

    const userMsg = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);

    const userInput = input;
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: userInput }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { text: data.reply, sender: "bot" },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "Error getting response ❌", sender: "bot" },
      ]);
    }
  };

  return (
    <div style={styles.container}>
      {/* ✅ UPDATED CHATBOX */}
      <div
        style={{
          ...styles.chatBox,
          height: expanded ? "300px" : "120px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={msg.sender === "user" ? styles.user : styles.bot}
          >
            <ReactMarkdown>{msg.text}</ReactMarkdown>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div style={styles.inputArea}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Ask something..."
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "280px",
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: "10px",
    transition: "all 0.3s ease",
  },

  chatBox: {
    maxHeight: "300px",
    overflowY: "auto",
    padding: "10px",
    lineHeight: "1.5",
  },

  user: {
    textAlign: "right",
    background: "#007bff",
    color: "#fff",
    padding: "8px",
    margin: "5px",
    borderRadius: "10px",
  },

  bot: {
    textAlign: "left",
    background: "#eee",
    padding: "8px",
    margin: "5px",
    borderRadius: "10px",
    whiteSpace: "pre-wrap",
  },

  inputArea: {
    display: "flex",
    borderTop: "1px solid #ccc",
  },

  input: {
    flex: 1,
    padding: "10px",
    border: "none",
  },

  button: {
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
  },
};