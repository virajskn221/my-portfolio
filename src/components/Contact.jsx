import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { CONTACT_LINKS } from "../data.js";

const encode = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Netlify Forms submit (works when deployed on Netlify with the hidden
  // static form present in index.html — see README).
  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": "contact", ...form }),
    })
      .then(() => {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact">
      <Reveal className="panel contact-card">
        <h2>Let&apos;s build something.</h2>
        <p>Open to frontend &amp; fintech roles. Send a message or reach me directly:</p>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          className="contact-form"
          onSubmit={onSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hp">
            <label>Don&apos;t fill this out: <input name="bot-field" /></label>
          </p>
          <div className="cf-row">
            <input type="text" name="name" placeholder="Your name" required data-hover
              value={form.name} onChange={update} />
            <input type="email" name="email" placeholder="Your email" required data-hover
              value={form.email} onChange={update} />
          </div>
          <textarea name="message" placeholder="What are you building?" rows="4" required data-hover
            value={form.message} onChange={update} />
          <button type="submit" className="btn btn-primary cf-send" data-hover disabled={status === "sending"}>
            {status === "sent" ? "Message sent ✓" : status === "sending" ? "Sending…" : "Send message"}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
          {status === "error" && (
            <p style={{ color: "var(--amber)", marginTop: "10px", fontSize: "13px" }}>
              Couldn&apos;t send — please email me directly instead.
            </p>
          )}
        </form>

        <div className="contact-links">
          {CONTACT_LINKS.map((l) => (
            <a
              key={l.text}
              className="c-link"
              href={l.href}
              data-hover
              {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
            >
              {l.text}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
