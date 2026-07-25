"use client";

import { useState } from "react";
import { CheckCircle2, Send, Mail, PlayCircle } from "lucide-react";
import Reveal from "./Reveal";

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "gyanjourneywithus@gmail.com";
const YOUTUBE_URL = "https://youtube.com/@Gyanjourney";

export default function Contact() {
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    if (!form.checkValidity()) {
      setValidated(true);
      return;
    }

    setValidated(false);
    setError("");
    setSending(true);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to send email. Please try again later.");
      }

      setSubmitted(true);
      setValues({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err.message || "Unable to send email. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="gj-section">
      <div className="container">
        <div className="gj-contact-wrap">
          <Reveal as="p" className="gj-eyebrow text-center">
            {"Contact"}
          </Reveal>
          <Reveal as="h2" className="gj-section-title text-center">
            Let’s Connect
          </Reveal>
          <Reveal as="p" className="gj-section-sub text-center gj-mx-auto">
            Share your ideas, collaboration requests, or feedback about the channel. Your message will be sent directly to the email address configured on the site.
          </Reveal>

          <div className="gj-contact-grid">
            <Reveal className="gj-contact-card">
              <div className="gj-contact-card-content">
                <h3 className="gj-card-heading">Contact Info</h3>
                <p className="gj-contact-copy">
                  Use the form to send a detailed message, or reach out directly via email or YouTube.
                </p>
              </div>

              <div className="gj-contact-details">
                <div className="gj-contact-detail">
                  <Mail size={20} />
                  <div>
                    <span>Email</span>
                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  </div>
                </div>
                <div className="gj-contact-detail">
                  <PlayCircle size={20} />
                  <div>
                    <span>YouTube</span>
                    <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                      Gyan Journey
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal
              as="form"
              id="contactForm"
              className={`gj-glass-card gj-contact-form ${validated ? "gj-was-validated" : ""}`}
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="gj-form-grid">
                <div className="gj-form-field gj-form-field-half">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="gj-input"
                    required
                    minLength={2}
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                  />
                  <div className="gj-invalid-feedback">Please enter your name (min 2 characters).</div>
                </div>

                <div className="gj-form-field gj-form-field-half">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="gj-input"
                    required
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                  />
                  <div className="gj-invalid-feedback">Please enter a valid email address.</div>
                </div>

                <div className="gj-form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="gj-input"
                    rows={6}
                    required
                    minLength={10}
                    placeholder="Tell me what you're looking for..."
                    value={values.message}
                    onChange={handleChange}
                  />
                  <div className="gj-invalid-feedback">Message should be at least 10 characters.</div>
                </div>
              </div>

              {submitted && (
                <div className="gj-form-success">
                  <CheckCircle2 size={18} />
                  Message sent successfully. I will get back to you soon.
                </div>
              )}

              {error && (
                <div className="gj-form-error gj-mt-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn gj-btn-primary btn-lg gj-send-button mt-4"
                disabled={sending}
              >
                {sending ? "Sending..." : "Send Message"} <Send size={16} />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
