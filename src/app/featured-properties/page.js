"use client";

import { useState } from "react";
import Image from "next/image";

const properties = [
    {
        id: 1,
        name: "Luxury Villa in Palm Jumeirah",
        location: "Palm Jumeirah",
        price: "AED 15,000,000",
        type: "Buy",
        beds: 5,
        baths: 6,
        area: "6,500 sqft",
    },
    {
        id: 2,
        name: "Modern Apartment in Downtown",
        location: "Downtown Dubai",
        price: "AED 3,500,000",
        type: "Buy",
        beds: 2,
        baths: 3,
        area: "1,450 sqft",
    },
    {
        id: 3,
        name: "Spacious Villa in Arabian Ranches",
        location: "Arabian Ranches",
        price: "AED 85,000 / year",
        type: "Rent",
        beds: 4,
        baths: 5,
        area: "4,200 sqft",
    },
];

export default function FeaturedPropertiesPage() {
    const [search, setSearch] = useState("");
    const [type, setType] = useState("Buy");

    const filteredProperties = properties.filter(
        (prop) =>
            prop.name.toLowerCase().includes(search.toLowerCase()) &&
            prop.type === type
    );

    return (
        <main className="min-h-screen bg-black text-white pb-24">
            {/* Hero Section */}
            <div className="relative w-full h-[30vh] overflow-hidden">
                <div className="absolute inset-0 bg-zinc-900">
                    <div className="w-full h-full bg-gradient-to-b from-transparent to-black/80" />
                </div>
                <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-4">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-2">
                        Featured <span className="text-[#e0b973]">Properties</span>
                    </h1>
                    <p className="max-w-xl text-gray-300 text-sm">
                        Explore exclusive resale properties in Dubai.
                    </p>
                </div>
            </div>

            {/* Filter Section */}
            <div className="max-w-7xl mx-auto px-4 py-8 w-full">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 w-full">
                    <div className="flex items-center gap-2 border border-zinc-700 rounded-full px-4 py-3 w-full lg:w-1/2 bg-zinc-900/50">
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
                            placeholder="Search for a Property by Name"
                            className="focus:outline-none w-full text-white bg-transparent placeholder-gray-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex bg-zinc-900 rounded-full p-1 border border-zinc-800">
                            <button
                                onClick={() => setType("Buy")}
                                className={`${type === "Buy"
                                        ? "bg-white text-black font-semibold"
                                        : "text-gray-400 font-light"
                                    } text-xs md:text-sm px-6 py-2 rounded-full transition-all`}
                            >
                                Buy
                            </button>
                            <button
                                onClick={() => setType("Rent")}
                                className={`${type === "Rent"
                                        ? "bg-white text-black font-semibold"
                                        : "text-gray-400 font-light"
                                    } text-xs md:text-sm px-6 py-2 rounded-full transition-all`}
                            >
                                Rent
                            </button>
                        </div>

                        <button className="px-6 py-2 bg-[#e0b973] hover:bg-[#d4a85f] text-black font-semibold rounded-full transition-colors duration-200 flex items-center gap-2 text-sm">
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3"
                                ></path>
                            </svg>
                            Show on Map
                        </button>
                    </div>
                </div>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 max-w-7xl mx-auto pb-16">
                {filteredProperties.map((prop) => (
                    <div
                        key={prop.id}
                        className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-[#e0b973] transition-all duration-300 shadow-xl"
                    >
                        <div className="relative aspect-[4/3] w-full bg-zinc-800 flex items-center justify-center">
                            <span className="text-gray-600 font-light uppercase text-xs">
                                Property Image
                            </span>
                            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded uppercase font-bold tracking-wider">
                                {prop.type === "Buy" ? "For Sale" : "For Rent"}
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="space-y-1">
                                <h3 className="text-xl font-semibold group-hover:text-[#e0b973] transition-colors leading-tight">
                                    {prop.name}
                                </h3>
                                <p className="text-sm text-gray-400 flex items-center gap-1">
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                        ></path>
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                        ></path>
                                    </svg>
                                    {prop.location}
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                                <div className="text-[#e0b973] font-bold text-lg">
                                    {prop.price}
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-2 text-[#bebebe]">
                                <div className="flex flex-col items-center gap-1">
                                    <span className="text-xs font-semibold">{prop.beds} Beds</span>
                                </div>
                                <div className="flex flex-col items-center gap-1 border-x border-zinc-800">
                                    <span className="text-xs font-semibold">{prop.baths} Baths</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="text-xs font-semibold text-center">{prop.area}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProperties.length === 0 && (
                <div className="text-center py-20 px-4">
                    <p className="text-gray-500 text-lg">
                        No properties found matching &quot;{search}&quot; for {type}.
                    </p>
                </div>
            )}
        </main>
    );
}
