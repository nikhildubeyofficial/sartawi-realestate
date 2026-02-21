"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-transparent shadow-sm px-4 py-4 flex items-center justify-between relative z-50">
            <Link href="/" className="flex items-center">
                <Image
                    alt="Sartawi Properties"
                    width={230}
                    height={85}
                    className="w-36 sm:w-48 md:w-56 lg:w-60 xl:w-64 h-auto"
                    src="/Logo-srtvii.png"
                    priority
                />
            </Link>
            <div className="md:hidden">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-white focus:outline-none"
                >
                    <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        height="24"
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {isOpen ? (
                            <>
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </>
                        ) : (
                            <>
                                <line x1="3" y1="12" x2="21" y2="12"></line>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <line x1="3" y1="18" x2="21" y2="18"></line>
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center mr-10">
                <Link
                    href="/developers"
                    className="text-white hover:text-[#e0b973] transition-colors"
                >
                    Developers
                </Link>
                <Link
                    href="/featured-properties"
                    className="text-white hover:text-[#e0b973] transition-colors"
                >
                    Featured Properties
                </Link>
                <div className="relative group">
                    <button className="text-white hover:text-[#e0b973] flex items-center gap-1 transition-colors">
                        Our Services{" "}
                        <svg
                            stroke="currentColor"
                            fill="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 512 512"
                            height="16"
                            width="16"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path>
                        </svg>
                    </button>
                    <div className="absolute top-full left-0 pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="bg-black border border-gray-700 rounded-md shadow-lg overflow-hidden">
                            {[
                                { name: "Homes for Sale", href: "/services/homes-for-sale" },
                                { name: "Homes for Rent", href: "/services/homes-for-rent" },
                                {
                                    name: "Commercial for Sale",
                                    href: "/services/commercial-for-sale",
                                },
                                {
                                    name: "Commercial for Rent",
                                    href: "/services/commercial-for-rent",
                                },
                                { name: "Partner Services", href: "/services/partner-services" },
                            ].map((service) => (
                                <Link
                                    key={service.href}
                                    className="block px-4 py-3 text-sm text-white hover:bg-[#1a1a1a] hover:text-[#e0b973] transition-all"
                                    href={service.href}
                                >
                                    {service.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
                <Link
                    href="/about"
                    className="text-white hover:text-[#e0b973] transition-colors"
                >
                    About Us
                </Link>
                <Link
                    href="/about#contact-section"
                    className="text-white hover:text-[#e0b973] transition-colors"
                >
                    Contact Us
                </Link>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-black border-t border-gray-800 flex flex-col p-4 space-y-4 z-50 md:hidden">
                    <Link
                        href="/developers"
                        className="text-white hover:text-[#e0b973]"
                        onClick={() => setIsOpen(false)}
                    >
                        Developers
                    </Link>
                    <Link
                        href="/featured-properties"
                        className="text-white hover:text-[#e0b973]"
                        onClick={() => setIsOpen(false)}
                    >
                        Featured Properties
                    </Link>
                    <div className="space-y-2">
                        <p className="text-gray-500 text-xs uppercase font-bold px-1">
                            Our Services
                        </p>
                        {[
                            { name: "Homes for Sale", href: "/services/homes-for-sale" },
                            { name: "Homes for Rent", href: "/services/homes-for-rent" },
                            {
                                name: "Commercial for Sale",
                                href: "/services/commercial-for-sale",
                            },
                            {
                                name: "Commercial for Rent",
                                href: "/services/commercial-for-rent",
                            },
                            { name: "Partner Services", href: "/services/partner-services" },
                        ].map((service) => (
                            <Link
                                key={service.href}
                                className="block px-2 py-1 text-white hover:text-[#e0b973]"
                                href={service.href}
                                onClick={() => setIsOpen(false)}
                            >
                                {service.name}
                            </Link>
                        ))}
                    </div>
                    <Link
                        href="/about"
                        className="text-white hover:text-[#e0b973]"
                        onClick={() => setIsOpen(false)}
                    >
                        About Us
                    </Link>
                    <Link
                        href="/about#contact-section"
                        className="text-white hover:text-[#e0b973]"
                        onClick={() => setIsOpen(false)}
                    >
                        Contact Us
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
