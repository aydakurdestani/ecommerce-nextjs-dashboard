"use client";
import { useState } from "react";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-2 text-blue-700 dark:text-blue-400">
        Contact Us
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        We’d love to hear from you!
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-blue-600 dark:text-blue-400">📍</span>
            <p>123 E-commerce St, Web City, WC 12345</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-blue-600 dark:text-blue-400">📞</span>
            <p>+1 234 567 890</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-blue-600 dark:text-blue-400">📧</span>
            <p>support@ecommerce.com</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-blue-600 dark:text-blue-400">🕒</span>
            <p>Mon-Fri 9am - 6pm</p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {submitted && (
            <p className="text-green-600">
              Thank you! We received your message.
            </p>
          )}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={5}
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-200 text-blue-700 dark:bg-blue-700 dark:text-blue-200 py-3 rounded-lg hover:bg-blue-700 hover:text-blue-200 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
