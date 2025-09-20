"use client";
import React from "react";

const ContactPage: React.FC = () => {
  return (
    <section className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-yellow-500 mb-6">Contact Us</h2>
      <p className="text-gray-300 mb-6">
        Have PUBG queries? Want to join our squad? Reach us here:
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-yellow-500 bg-black text-white rounded-lg p-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-yellow-500 bg-black text-white rounded-lg p-3"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-yellow-500 bg-black text-white rounded-lg p-3 h-28"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-400"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
