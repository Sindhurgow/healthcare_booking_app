
import { useState } from "react";

export default function BookForm({ doctor }: { doctor: any }) {
  const [form, setForm] = useState({ name: "", email: "", datetime: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    console.log("Appointment booked", form);
  }

  if (submitted) {
  return <div className="success-message">Appointment booked successfully!</div>;
}

return (
  <form onSubmit={handleSubmit} className="book-form">
    <input
      name="name"
      required
      onChange={handleChange}
      placeholder="Your Name"
    />
    <input
      name="email"
      type="email"
      required
      onChange={handleChange}
      placeholder="Email"
    />
    <input
      name="datetime"
      type="datetime-local"
      required
      onChange={handleChange}
    />
    <button type="submit">Book Appointment</button>
  </form>
);

}
