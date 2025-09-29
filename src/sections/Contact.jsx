import React from "react";
import "./Contact.css";
import Button from "../components/ui/Button.jsx";
import Sticker from "../components/ui/Sticker.jsx";
import useReveal from "../lib/useReveal.js";

export default function Contact() {
  useReveal();

  function onSubmit(e) {
    e.preventDefault();
    alert("Thanks! I’ll get back to you soon.");
  }

  return (
    <section id="contact" className="tile card span-4 reveal">
      <h2 className="h2">Contact <Sticker type="heart" size={14} /></h2>
      <p className="p">Email is best. I’m open to internships, collaborations, and focused side projects.</p>

      <form className="form compact" onSubmit={onSubmit}>
        <label><span>Name</span><input required name="name" /></label>
        <label><span>Email</span><input required type="email" name="email" /></label>
        <label className="full"><span>Message</span><textarea required rows="4" name="message" /></label>
        <div className="full"><Button className="primary" type="submit">Send</Button></div>
      </form>

      <div className="actions" style={{ marginTop: 10 }}>
        <Button href="mailto:eshwarsaikandimalla@gmail.com">Email</Button>
        <Button href="tel:+919100246079">Call</Button>
        <Button href="https://github.com/Eshwar954" target="_blank" rel="noreferrer">GitHub</Button>
        <Button href="https://www.linkedin.com/in/eshwarsai-k-79695a251/" target="_blank" rel="noreferrer">LinkedIn</Button>
      </div>
    </section>
  );
}

