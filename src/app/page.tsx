"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <section className="flex flex-col items-center text-center">
      <img
        src="pubg.jpg"
        alt="PUBG Home"
        className="rounded-2xl shadow-2xl mb-6 max-w-4xl border-4 border-yellow-500"
      />
      <h2 className="text-4xl font-extrabold text-yellow-500 mb-4">
        Welcome to PUBG Fan Zone
      </h2>
      <p className="text-lg text-gray-300 max-w-2xl">
        This is a simple PUBG-themed website built with Next.js 15, TypeScript,
        and Tailwind CSS. Get ready for the battlegrounds and feel the vibe of
        the game!
      </p>
    </section>
  );
};

export default HomePage;
