import React from "react";

const Contact = () => {
  const handleFormSubmit = (formData) =>{
    const formInputData = Object.fromEntries(formData.entries())
  }
  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
      <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
        <input
          className="form-control"
          type="text"
          required
          autoComplete="false"
          placeholder="Enter your name"
          name="username"
        />
        <input
          type="email"
          className="form-control"
          placeholder="Enter you email"
          name="email"
          required
          autoComplete="off"
        />
        <textarea
          className="form-control"
          placeholder="Enter the message"
          name="message"
          row="10"
          required
          autoComplete="false"
        ></textarea>
        <button type="submit">
          Send
        </button>
      </form>
      </div>
    </section>
  );
};

export default Contact;
