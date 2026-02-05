import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSnowflake } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import "../styles/Chatbot.css";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I'm IceBot, Ask me anything about ice skating!" }
  ]);
  const [input, setInput] = useState("");

  const botReply = (userText) => {
    if (userText.toLowerCase().includes("figure")) {
      return "Figure skating is a beautiful sport combining jumps, spins, and artistic performance.";
    }
    if (userText.toLowerCase().includes("speed")) {
      return "Speed skating focuses on racing across ice at high speed, either short-track or long-track.";
    }
    if (userText.toLowerCase().includes("gear")) {
      return "Ice skating gear includes boots, blades, helmets, and protective padding.";
    }
    return "I'm still learning! Try asking about skating types-figure, gear, or speed.";
  };

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userMessage = { sender: "user", text: input };
    const botMessage = { sender: "bot", text: botReply(input) };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <>
      <div className="chatbot-button" onClick={() => setOpen(!open)}>
        <FontAwesomeIcon
          icon={faSnowflake}
        />
      </div>

      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            IceBot Assistant
            <span onClick={() => setOpen(false)}>✖</span>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chatbot-message ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
