"use client";

import { useState } from "react";

const Hero = () => {
    const [isBuy, setIsBuy] = useState(true);

    return (
        <div className="relative h-[95vh] w-full overflow-hidden text-white">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src="/background.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/40 z-1" />

            <div className="relative z-10 flex flex-col h-full justify-center items-center text-center px-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
                    Discover Your Dream Property
                    <br /> with <span className="font-semibold">Sartawi</span>
                </h1>

                <div className="mt-8 flex items-center bg-gradient-to-r from-zinc-700 to-zinc-800 rounded-full p-1">
                    <button
                        onClick={() => setIsBuy(true)}
                        className={`${isBuy ? "bg-white text-black font-bold" : "text-white font-light"
                            } px-6 py-2 rounded-full shadow-sm transition-all`}
                    >
                        Buy
                    </button>
                    <button
                        onClick={() => setIsBuy(false)}
                        className={`${!isBuy ? "bg-white text-black font-bold" : "text-white font-light"
                            } px-6 py-2 rounded-full shadow-sm transition-all`}
                    >
                        Rent
                    </button>
                </div>

                <div className="mt-6 w-full max-w-xl">
                    <div className="flex bg-[#696969]/60 backdrop-blur-md rounded-full overflow-hidden border border-white/20">
                        <input
                            type="text"
                            placeholder="Search for Properties, Location etc..."
                            className="flex-grow px-4 py-3 bg-transparent text-white placeholder-white/80 focus:outline-none font-semibold"
                        />
                        <button className="bg-black m-1 py-2 px-8 text-white rounded-full hover:bg-white hover:text-black transition font-semibold">
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
