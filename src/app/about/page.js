import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="bg-black text-white font-sans">
            <section className="bg-black text-white px-6 py-24 sm:px-10 lg:px-24 relative overflow-hidden pt-32">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                    <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-gray-700 opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[10%] right-[5%] w-72 h-72 bg-gray-600 opacity-10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative max-w-6xl mx-auto space-y-32 z-10">
                    {/* Who Are We Section */}
                    <div className="flex flex-col lg:flex-row items-center gap-12 group">
                        <div className="w-full lg:w-[55%] order-1 lg:order-none">
                            <h2 className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 uppercase mb-6 tracking-widest">
                                Who Are We
                            </h2>
                            <div className="text-lg leading-relaxed text-gray-300">
                                <span className="italic text-white font-medium block mb-4">
                                    “From a Village of Hope to a City of Dreams”
                                </span>
                                <p>
                                    Sartawi Properties was born from the dreams of two brothers from a
                                    small village in Palestine—a name that stands for{" "}
                                    <strong className="text-white">TRUST, RESILIENCE and AMBITION</strong>.
                                </p>
                                <br />
                                <p>
                                    With over two decades of combined experience, they have witnessed
                                    the city’s transformation firsthand and developed a unique
                                    understanding of its market dynamics.
                                </p>
                                <br />
                                <p>
                                    They transformed their local expertise into a global real estate
                                    company, helping international investors navigate the city’s
                                    dynamic and booming property market.
                                </p>
                            </div>
                        </div>
                        <div className="w-full lg:w-[45%] order-2 lg:order-none transition-transform duration-300 group-hover:scale-[1.02]">
                            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-800 bg-zinc-900 flex items-center justify-center">
                                <span className="text-gray-600">Founders Image</span>
                            </div>
                        </div>
                    </div>

                    {/* Our Purpose Section */}
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-12 group">
                        <div className="w-full lg:w-[55%] order-1 lg:order-none">
                            <h2 className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white uppercase mb-6 tracking-widest">
                                Our Purpose
                            </h2>
                            <div className="text-lg leading-relaxed text-gray-300">
                                <p>
                                    At Sartawi Properties, our purpose goes beyond transactions—we help
                                    shape futures. As trusted real estate brokers, we guide
                                    international investors through Dubai’s dynamic property market
                                    with transparency, tailored support, and reliable results.
                                </p>
                                <br />
                                <p>
                                    Our mission is to build lasting relationships by offering
                                    personalized solutions that meet each client’s unique goals.
                                </p>
                                <br />
                                <p>
                                    With a profound understanding of the local market and a global
                                    perspective, we are well equipped to navigate the complexities of
                                    Dubai’s real estate landscape and deliver outstanding results.
                                </p>
                                <br />
                                <p>
                                    We aim to create a global community of investors built on
                                    integrity, expertise, and long-term value while our experts
                                    navigate the complexities of Dubai’s real estate landscape and
                                    deliver outstanding results.
                                </p>
                            </div>
                        </div>
                        <div className="w-full lg:w-[45%] order-2 lg:order-none transition-transform duration-300 group-hover:scale-[1.02]">
                            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-800 bg-zinc-900 flex items-center justify-center">
                                <span className="text-gray-600">Purpose Image</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements Section */}
            <section className="bg-[#111] py-12 text-center w-full">
                <h2 className="text-3xl font-bold mb-8">What have we Achieved</h2>
                <div className="flex flex-wrap justify-around gap-12 px-10 text-white max-w-6xl mx-auto">
                    <div>
                        <p className="text-sm">Total Properties</p>
                        <p className="text-3xl font-bold">1000+</p>
                    </div>
                    <div>
                        <p className="text-sm">Properties Sold</p>
                        <p className="text-3xl font-bold">100+</p>
                    </div>
                    <div>
                        <p className="text-sm">Total Clients</p>
                        <p className="text-3xl font-bold">60+</p>
                    </div>
                    <div>
                        <p className="text-sm">Total Locations</p>
                        <p className="text-3xl font-bold">25+</p>
                    </div>
                </div>
            </section>

            {/* Founding Team Section */}
            <section className="py-20 px-6 max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">Our Founding Team</h2>
                <div className="space-y-16">
                    <div className="flex flex-col md:flex-row md:flex-row-reverse items-center gap-8">
                        <div className="relative w-full md:w-1/2 h-72 rounded-lg overflow-hidden shadow-lg border border-gray-800 bg-zinc-900 flex items-center justify-center">
                            <span className="text-gray-600">Mohannad Younis</span>
                        </div>
                        <div className="w-full md:w-1/2 text-left space-y-4">
                            <blockquote className="text-lg text-gray-300 leading-relaxed font-light">
                                Our passion for real estate fuels our dedication to pushing
                                boundaries and creating innovative solutions. By leveraging our
                                advanced platform, we&#x27;re committed to shaping Dubai&#x27;s future
                                and demonstrating that with the right values and work ethic,
                                anything is achievable. Together, let&#x27;s make this decade even
                                more remarkable than the last.
                            </blockquote>
                            <p className="font-semibold text-xl text-white">Mohannad Younis</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="relative w-full md:w-1/2 h-72 rounded-lg overflow-hidden shadow-lg border border-gray-800 bg-zinc-900 flex items-center justify-center">
                            <span className="text-gray-600">Mohammed Younis</span>
                        </div>
                        <div className="w-full md:w-1/2 text-left space-y-4">
                            <blockquote className="text-lg text-gray-300 leading-relaxed font-light">
                                Dubai&#x27;s remarkable success story is a testament to its
                                exceptional infrastructure and top-tier living standards. As a
                                leader in real estate, Sartawi Properties is committed to driving
                                this growth even further. With our advanced platform, we&#x27;re
                                poised to attract more residents and foreign investment, building on
                                Dubai&#x27;s reputation as a global city.
                            </blockquote>
                            <p className="font-semibold text-xl text-white">Mohammed Younis</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact-section" className="relative h-[90vh] bg-zinc-900 text-white min-h-[600px]">
                <div className="absolute inset-0 bg-black/70 z-0"></div>
                <div className="relative z-10 flex items-center justify-center h-full px-4">
                    <div className="bg-[#111111] p-8 rounded-md w-full max-w-xl shadow-lg border border-[#222]">
                        <h2 className="text-center text-3xl font-bold mb-6 text-white">Contact Us</h2>
                        <form className="space-y-4">
                            <input
                                type="text"
                                placeholder="Enter Full Name"
                                className="w-full bg-[#262626] rounded px-4 py-2 text-sm text-[#d0d0d0] placeholder-[#606060] focus:outline-none focus:ring-2 focus:ring-blue-600"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Enter Email Address"
                                className="w-full bg-[#262626] rounded px-4 py-2 text-sm text-[#d0d0d0] placeholder-[#606060] focus:outline-none focus:ring-2 focus:ring-blue-600"
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Enter Phone Number"
                                className="w-full bg-[#262626] rounded px-4 py-2 text-sm text-[#d0d0d0] placeholder-[#606060] focus:outline-none focus:ring-2 focus:ring-blue-600"
                                required
                            />
                            <select className="w-full bg-[#262626] rounded px-4 py-2 text-sm text-[#d0d0d0] focus:outline-none focus:ring-2 focus:ring-blue-600" required>
                                <option value="">What are you Looking for</option>
                                <option value="Buy">Buy</option>
                                <option value="Rent">Rent</option>
                            </select>
                            <select className="w-full bg-[#262626] rounded px-4 py-2 text-sm text-[#d0d0d0] focus:outline-none focus:ring-2 focus:ring-blue-600" required>
                                <option value="">Which Area are you Looking for</option>
                                <option>Palm Jumeirah</option>
                                <option>Arabian Ranches</option>
                                <option>Business Bay</option>
                                {/* ... other options */}
                            </select>
                            <textarea
                                placeholder="Any Other Comments"
                                className="w-full bg-[#262626] text-[#d0d0d0] rounded px-4 py-2 text-sm h-24 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full bg-white text-black py-2 rounded font-semibold hover:bg-gray-200 transition"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}
