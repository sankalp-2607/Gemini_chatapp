import React, { useState } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import ReactMarkdown from 'react-markdown';

const Main = () => {

  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Core function: sends text to backend
  const sendPromptWithText = async (text) => {
    if (!text.trim()) return;

    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: text }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setAnswer(data.text);
      setInput("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Wrapper for input & send icon
  const sendPrompt = () => {
    sendPromptWithText(input);
  };

  // 🔹 Card click handler
  const handleCardClick = (text) => {
    setInput(text);           // show text in input
    sendPromptWithText(text); // send immediately
  };

  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="user" />
      </div>

      <div className="main-container">

        {!answer && (
          <>
            <div className="greet">
              <p><span>Hello, Sankalp!</span></p>
              <p>How can I help you today?</p>
            </div>

            <div className="cards">
              <div
                className="card"
                onClick={() =>
                  handleCardClick("Suggest beautiful places to see on an upcoming road trip")
                }
              >
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>

              <div
                className="card"
                onClick={() =>
                  handleCardClick("Briefly summarize this concept: urban planning")
                }
              >
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>

              <div
                className="card"
                onClick={() =>
                  handleCardClick("Brainstorm team bonding activities for our work retreat")
                }
              >
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>

              <div
                className="card"
                onClick={() =>
                  handleCardClick("Improve the readability of the following code")
                }
              >
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        )}

        {loading && <p className="loading">Thinking...</p>}

        {error && <p className="error">{error}</p>}

        {answer && (
          <div className="result" style={{ lineHeight: '1.6', textAlign: 'left' }}>
            <ReactMarkdown>{answer}</ReactMarkdown>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter a prompt here"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendPrompt(); // ⌨️ Enter key support
                }
              }}
              disabled={loading}
            />

            <div>
              <img src={assets.gallery_icon} alt="gallery_icon" />
              <img src={assets.mic_icon} alt="mic_icon" />
              <img
                src={assets.send_icon}
                alt="send_icon"
                onClick={!loading ? sendPrompt : undefined}
                style={{
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.5 : 1,
                }}
              />
            </div>
          </div>

          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double-check its responses.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Main;
