"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-6xl mx-auto py-20 px-8">
      <p className="text-sm tracking-[0.3em] uppercase text-brand-gold mb-4">Contact Us</p>
      <h1 className="font-serif text-5xl text-brand-maroon mb-6 leading-tight">
        Get in touch.
      </h1>
      <p className="text-lg text-brand-cocoa/80 mb-12 max-w-2xl">
        Have a question or want to learn more about our sweets? Send us a message and we&apos;ll get back to you.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Form */}
        <div className="lg:col-span-2 bg-white border border-brand-gold/30 rounded-xl shadow-sm p-8">
          {status === "success" ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-serif text-brand-maroon mb-2">Message Sent!</h2>
              <p className="text-brand-cocoa/80">Thank you for getting in touch. We will reply to your email shortly.</p>
              <button 
                onClick={() => setStatus("idle")}
                className="mt-6 px-6 py-2 bg-brand-cream border border-brand-maroon text-brand-maroon rounded hover:bg-brand-maroon hover:text-white transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-cocoa mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full p-3 border border-brand-cocoa/20 rounded focus:border-brand-maroon focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-cocoa mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91"
                    className="w-full p-3 border border-brand-cocoa/20 rounded focus:border-brand-maroon focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-cocoa mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full p-3 border border-brand-cocoa/20 rounded focus:border-brand-maroon focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-cocoa mb-1">Message</label>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  rows={5}
                  className="w-full p-3 border border-brand-cocoa/20 rounded focus:border-brand-maroon focus:outline-none"
                />
              </div>
              
              {status === "error" && (
                <p className="text-red-500 text-sm">There was an error sending your message. Please try again.</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3 bg-brand-maroon text-brand-cream font-bold rounded hover:bg-brand-cocoa transition-colors disabled:opacity-50"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

        {/* Company info placeholders */}
        <div className="space-y-6">
          <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-6">
            <h3 className="font-serif text-xl text-brand-maroon mb-3">Company</h3>
            <p className="text-brand-cocoa/80 text-sm">Nataraja Sweets</p>
          </div>
          <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-6">
            <h3 className="font-serif text-xl text-brand-maroon mb-3">Address</h3>
            <p className="text-brand-cocoa/80 text-sm leading-relaxed">
              [Street Address]<br />
              [City], Tamil Nadu<br />
              India — [PIN]
            </p>
          </div>
          <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-6">
            <h3 className="font-serif text-xl text-brand-maroon mb-3">Phone</h3>
            <p className="text-brand-cocoa/80 text-sm">[+91 XXXXX XXXXX]</p>
          </div>
          <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-6">
            <h3 className="font-serif text-xl text-brand-maroon mb-3">Email</h3>
            <p className="text-brand-cocoa/80 text-sm">[contact@natarajasweets.com]</p>
          </div>
        </div>
      </div>
    </div>
  );
}
