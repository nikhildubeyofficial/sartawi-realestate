"use client";

import Image from "next/image";

export default function HomesForSale() {
    return (
        <main className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-[#0a0a0a] via-black to-[#1a1a1a] text-white py-24 px-6 sm:px-10 lg:px-24 overflow-hidden min-h-[70vh] flex items-center">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-[#e0b973] to-[#f4d03f] rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-6xl mx-auto relative z-10 w-full">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-[#e0b973] to-[#f4d03f] bg-clip-text text-transparent">
                                <div className="w-8 h-8 bg-gradient-to-r from-[#e0b973] to-[#f4d03f] rounded-lg flex items-center justify-center">
                                    {/* Icon placeholder or actual icon if available */}
                                    <span className="text-black text-xs font-bold">★</span>
                                </div>
                                <span className="text-sm font-semibold tracking-wider uppercase">Premium Service</span>
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                                Find Your
                                <span className="block bg-gradient-to-r from-[#e0b973] to-[#f4d03f] bg-clip-text text-transparent">
                                    Dream Home
                                </span>
                            </h1>
                            <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                                Discover your dream home with our extensive collection of residential properties. From cozy apartments to luxury villas, we offer a wide range of homes for sale across Dubai's most desirable locations.
                            </p>
                        </div>

                        <div className="relative group">
                            <div className="relative bg-gradient-to-br from-[#111111] to-[#1a1a1a] p-8 rounded-3xl border border-[#262626] hover:border-[#e0b973] transition-all duration-500 hover:shadow-2xl hover:shadow-[#e0b973]/20 overflow-hidden min-h-[400px] flex items-center justify-center">
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-20 transition-all duration-500 rounded-3xl scale-105 group-hover:scale-110"
                                    style={{ backgroundImage: "url('/serviceimage/HomeforSale.png')" }}
                                ></div>
                                <div className="relative z-10 text-center space-y-6">
                                    <div className="w-20 h-20 bg-gradient-to-br from-[#e0b973] to-[#f4d03f] flex items-center justify-center rounded-2xl mb-6 group-hover:scale-110 transition-all duration-500 mx-auto shadow-lg shadow-[#e0b973]/25">
                                        <span className="text-black text-2xl">🏠</span>
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-bold text-white group-hover:text-[#e0b973] transition-colors duration-300">
                                            Premium Selection
                                        </h3>
                                        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                                            Handpicked properties with premium amenities, prime locations, and exceptional value
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Inquiry Form Section */}
            <section className="bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] text-white py-20 px-6 sm:px-10 lg:px-24">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
                        <p className="text-gray-300 text-lg">Get in touch with our experts and start your journey today</p>
                    </div>

                    <div className="bg-gradient-to-br from-[#111111] to-[#1a1a1a] rounded-3xl border border-[#262626] p-8 shadow-2xl shadow-black/50">
                        <div className="max-w-xl mx-auto">
                            <h3 className="text-center text-3xl font-bold mb-8 text-white">Property Inquiry</h3>
                            <form className="space-y-6">
                                <input
                                    type="text"
                                    placeholder="Enter Full Name"
                                    className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all"
                                />
                                <select className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all">
                                    <option value="">Preferred Property Type</option>
                                    <option value="1 Bedroom">1 Bedroom</option>
                                    <option value="2 Bedrooms">2 Bedrooms</option>
                                    <option value="3 Bedrooms">3 Bedrooms</option>
                                    <option value="Other">Other</option>
                                </select>
                                <select className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all">
                                    <option value="">Budget</option>
                                    <option value="AED 40K - 100K">AED 40K - 100K</option>
                                    <option value="AED 100K - 300K">AED 100K - 300K</option>
                                    <option value="AED 300K and above">AED 300K and above</option>
                                    <option value="Other">Other</option>
                                </select>
                                <select className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all">
                                    <option value="">Purchase Timeline</option>
                                    <option value="Immediately">Immediately</option>
                                    <option value="3-6 months">3-6 months</option>
                                    <option value="6-12 months">6-12 months</option>
                                    <option value="Just searching">Just searching</option>
                                </select>
                                <input
                                    type="tel"
                                    placeholder="Enter Phone Number *"
                                    required
                                    className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all"
                                />
                                <input
                                    type="text"
                                    placeholder="Preferred Area"
                                    className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all"
                                />
                                <input
                                    type="email"
                                    placeholder="Enter Email Address"
                                    className="w-full bg-[#262626] border border-[#333] rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#e0b973]/50 transition-all"
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-[#e0b973] hover:text-white transition-all duration-300 transform active:scale-95"
                                >
                                    Submit Inquiry
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
