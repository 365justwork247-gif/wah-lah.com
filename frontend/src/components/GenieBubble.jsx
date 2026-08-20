import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X, Sparkles } from "lucide-react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import "./GenieBubble.css";

const API = `${BACKEND_URL}/api`;
const SESSION_KEY = "wahlah_genie_session";

export default function GenieBubble() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState(() => localStorage.getItem(SESSION_KEY) || "");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (!open || !sessionId) return;
    axios.get(`${API}/genie/history/${sessionId}`)
      .then(({ data }) => setMessages((data.messages || []).map(({ role, content, escalated }) => ({ role, content, escalated }))))
      .catch(() => {});
  }, [open, sessionId]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || typing) return;
    setInput("");
    setMessages((current) => [...current, { role: "user", content: text }]);
    setTyping(true);
    try {
      const { data } = await axios.post(`${API}/genie/chat`, { session_id: sessionId || undefined, message: text });
      setSessionId(data.session_id);
      localStorage.setItem(SESSION_KEY, data.session_id);
      setMessages((current) => [...current, { role: "assistant", content: data.reply, escalated: data.escalated }]);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", content: error.response?.data?.detail || "Genie is unavailable right now. Please try again shortly." }]);
    } finally { setTyping(false); }
  };

  return (
    <div className="genie-bubble">
      {open && (
        <section className="genie-panel" aria-label="Genie player support">
          <header className="genie-panel-header">
            <div><span className="genie-kicker"><Sparkles size={13} /> WAH-LAH SUPPORT</span><h2>Ask Genie</h2></div>
            <button type="button" className="genie-icon-button" onClick={() => setOpen(false)} aria-label="Close Genie"><X size={18} /></button>
          </header>
          <div className="genie-thread" aria-live="polite">
            {!messages.length && <p className="genie-empty">Deposits, redemptions, KYC, or account questions. I can point you to the next step.</p>}
            {messages.map((message, index) => <div key={`${index}-${message.role}`} className={`genie-message ${message.role}`}>{message.content}</div>)}
            {typing && <div className="genie-message assistant genie-typing"><span /><span /><span /></div>}
            <div ref={endRef} />
          </div>
          <form className="genie-composer" onSubmit={send}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="What do you need help with?" maxLength={2000} aria-label="Message Genie" />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || typing}><Send size={17} /></button>
          </form>
        </section>
      )}
      <button type="button" className={`genie-launcher ${open ? "is-open" : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close Genie" : "Open Genie"}>
        {open ? <X size={22} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
