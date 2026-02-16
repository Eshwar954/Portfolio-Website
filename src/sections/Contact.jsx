import React, { useState } from "react";
import "./Contact.css";
import Button from "../components/ui/Button.jsx";
import Sticker from "../components/ui/Sticker.jsx";
import useReveal from "../lib/useReveal.js";

export default function Contact() {
  useReveal();

  const [status, setStatus] = useState("idle"); 
  // idle | sending | success

  function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    // Simulate sending (replace later with EmailJS/Formspree if needed)
    setTimeout(() => {
      setStatus("success");
      e.target.reset();
    }, 1000);
  }

  return (
    <section id="contact" className="tile card span-4 reveal">
      <h2 className="h2">
        Contact <Sticker type="heart" size={14} />
      </h2>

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

      {status === "success" && (
        <p className="success-msg">
          Message sent successfully. I’ll get back to you soon.
        </p>
      )}

      <div className="actions" style={{ marginTop: 12 }}>
        <Button href="mailto:eshwarsaikandimalla@gmail.com">
          Email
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