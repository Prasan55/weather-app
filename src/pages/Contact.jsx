import { useState } from 'react';
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  function handleChange(event) { setForm(current => ({ ...current, [event.target.name]: event.target.value })); }
  function handleSubmit(event) { event.preventDefault(); setSubmitted(true); }
  return <section className="content-page contact-page"><p className="eyebrow">GET IN TOUCH</p><h1>Contact the SkyCast team.</h1><p className="lead">Send a comment or share feedback about the application.</p>
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field"><label htmlFor="name">Name</label><input id="name" name="name" value={form.name} onChange={handleChange} required autoComplete="name" /></div>
      <div className="form-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" value={form.email} onChange={handleChange} required autoComplete="email" /></div>
      <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="6" value={form.message} onChange={handleChange} required /></div>
      <button className="primary-button" type="submit">Send message</button>
      {submitted && <p className="success-message" role="status">Thanks, {form.name}. This demo form has recorded your message locally for this page session.</p>}
    </form>
    <p className="api-note">This is a front-end demonstration; the form does not send information to a server.</p>
  </section>;
}
