import React, { useState } from "react";
import "./Contact.css";
import Button from "../components/ui/Button.jsx";
import { ArrowUpRight, Mail } from "lucide-react";
import useReveal from "../lib/useReveal.js";

const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export default function Contact() {
  useReveal();

  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setFeedback("");

    if (!formEndpoint) {
      setStatus("error");
      setFeedback("Contact form is not configured yet. Add your form endpoint to the .env file.");
      return;
    }

    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFeedback("Message sent successfully. I'll get back to you soon.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("Couldn't send the message right now. Please try again in a moment.");
    }
  }

  return (
    <section id="contact" className="reveal">
      <p className="eyebrow"><Mail size={14} /> Contact</p>
      <h2 className="h2">Have a good<br />idea? Let&apos;s talk.</h2>

      <p className="p">
        Email is best. Open to full-stack/backend opportunities, internships, and meaningful collaborations.
      </p>

      <form className="form compact" onSubmit={onSubmit}>
        <label>
          <span>Name</span>
          <input required name="name" />
        </label>

        <label>
          <span>Email</span>
          <input required type="email" name="email" />
        </label>

        <label className="full">
          <span>Message</span>
          <textarea required rows="4" name="message" />
        </label>

        <div className="full">
          <Button
            className="primary"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </Button>
        </div>
      </form>

      {feedback && (
        <p className={status === "error" ? "error-msg" : "success-msg"}>
          {feedback}
        </p>
      )}

      <div className="contact-links">
        <Button href="mailto:eshwarsaikandimalla@gmail.com">
          Email <ArrowUpRight size={14} />
        </Button>
        <Button href="tel:+919100246079">
          Call
        </Button>
        <Button
          href="https://github.com/Eshwar954"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </Button>
        <Button
          href="https://www.linkedin.com/in/eshwarsai-k-79695a251/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </Button>
      </div>
    </section>
  );
}
