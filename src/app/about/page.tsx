"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <section className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-yellow-500 mb-4">About PUBG</h2>
      <p className="text-gray-300 leading-relaxed">
        PlayerUnknown's Battlegrounds (PUBG) is a battle royale game where
        players fight for survival and aim for the legendary "Winner Winner
        Chicken Dinner". This site is made as a fan tribute using Next.js 15 and
        Tailwind CSS.
      </p>
    </section>
  );
};

export default AboutPage;
