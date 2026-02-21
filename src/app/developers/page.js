"use client";

import { useState } from "react";
import Image from "next/image";

const developers = [
    "Emaar", "Ellington", "Deyaar", "Omniyat", "Arada", "Damac", "Binghatti", "Meraas", "Nakheel", "Azizi"
];

export default function DevelopersPage() {
    const [search, setSearch] = useState("");

    const filteredDevelopers = developers.filter(dev =>
        dev.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="min-h-screen bg-black text-white pb-24">
            {/* Hero Section */}
            <div className="relative w-full h-[30vh] overflow-hidden">
                <div className="absolute inset-0 bg-zinc-900">
                    {/* Placeholder for sunset.jpg */}
                    <div className="w-full h-full bg-gradient-to-b from-transparent to-black/80" />
                </div>
                <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-4">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-2">
                        Top <span className="text-[#e0b973]">Developers</span>
                    </h1>
                    <p className="max-w-xl text-gray-300 text-sm">
                        Explore Top Developers properties in Dubai.
                    </p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="flex my-20 gap-6 max-w-6xl justify-center items-center mx-auto px-4">
                <div className="max-w-xl mx-auto flex justify-center rounded-xl items-center h-full w-full bg-zinc-800/50 border border-zinc-700 pl-5">
                    <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        height="20"
                        width="20"
                        className="text-gray-400"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                        type="text"
                        placeholder="Search developers..."
                        className="w-full px-4 py-3 rounded-lg bg-transparent text-white placeholder-gray-400 focus:outline-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Developers Grid */}
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                {filteredDevelopers.map((dev) => (
                    <div
                        key={dev}
                        className="group relative aspect-square bg-zinc-900 rounded-xl border border-zinc-800 flex flex-col items-center justify-center p-6 hover:border-[#e0b973] transition-all duration-300"
                    >
                        <div className="w-full h-20 flex items-center justify-center mb-4">
                            {/* Placeholder for developer logo */}
                            <div className="text-gray-500 font-bold uppercase text-xs text-center border border-zinc-800 rounded px-3 py-1">
                                {dev}
                            </div>
                        </div>
                        <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                            {dev}
                        </p>
                    </div>
                ))}
            </div>

            {filteredDevelopers.length === 0 && (
                <p className="text-center text-gray-500 mt-10">No developers found matching &quot;{search}&quot;</p>
            )}
        </main>
    );
}
