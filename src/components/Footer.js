import Link from "next/link";
import Image from "next/image";

const Footer = () => {
    return (
        <footer className="bg-black text-white px-8 md:px-16 py-12">
            <div className="grid grid-cols-1 md:grid-cols-[400px_1fr] gap-20">
                <div className="bg-[#0f0f11] p-8 rounded-lg max-w-md min-h-[600px] flex flex-col justify-between">
                    <div className="flex flex-col gap-3 h-full flex-grow">
                        <h4 className="text-sm text-gray-400 mb-2 font-semibold uppercase">
                            Contact Us
                        </h4>
                        <h2 className="text-2xl font-light leading-snug mb-6">
                            Seeking personalized support? <br />
                            <span className="font-semibold flex-wrap">
                                Request a call from our team
                            </span>
                        </h2>
                        <form className="flex flex-col gap-4 flex-grow">
                            <input
                                type="text"
                                placeholder="YOUR NAME"
                                className="bg-transparent border font-sans border-gray-700 rounded px-3 py-2 text-sm focus:outline-none"
                            />
                            <input
                                type="text"
                                placeholder="PHONE NUMBER"
                                className="bg-transparent border font-sans border-gray-700 rounded px-3 py-2 text-sm focus:outline-none"
                            />
                            <div className="mt-auto">
                                <button
                                    type="submit"
                                    className="bg-[#192ff8] font-sans w-full hover:bg-blue-700 text-white py-2 rounded text-sm font-medium transition-colors"
                                >
                                    Send a request
                                </button>
                            </div>
                        </form>
                    </div>
                    <p className="text-xs text-gray-500 mt-6">Privacy</p>
                </div>

                <div className="flex flex-col justify-between h-full">
                    <div className="flex md:flex-row flex-col-reverse justify-between mb-8 flex-wrap gap-6">
                        <Link className="w-fit cursor-pointer" href="/about">
                            <h4 className="text-sm text-blue-500 mb-3 font-semibold uppercase">
                                About Us
                            </h4>
                            <ul className="space-y-1 text-sm font-sans text-gray-300">
                                <li>Who are we</li>
                                <li>Achievements</li>
                                <li>Contacts</li>
                            </ul>
                        </Link>
                        <div className="w-fit">
                            <Image
                                alt="Logo"
                                width={180}
                                height={60}
                                className="object-contain"
                                src="/Logo-srtvi.png"
                            />
                        </div>
                    </div>

                    <div className="mb-8">
                        <h4 className="text-sm text-blue-500 mb-3 font-semibold uppercase">
                            Contact Us
                        </h4>
                        <p className="text-sm font-sans leading-relaxed text-gray-300">
                            +97145525643 <br />
                            admin@sartawiproperties.com <br />
                            Sartawi properties, Parklane Tower, 901
                        </p>
                    </div>

                    <div className="mb-8 max-w-full">
                        <h4 className="text-sm text-blue-500 mb-3 font-semibold uppercase">
                            Subscription
                        </h4>
                        <div className="bg-transparent border border-gray-700 w-full rounded-xl px-4 py-2 text-blue-500 text-lg flex">
                            <input
                                type="email"
                                placeholder="E-mail"
                                className="bg-transparent px-3 text-white w-full text-sm focus:outline-none"
                            />
                            <button className="bg-transparent text-blue-500 text-lg">→</button>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex space-x-4 text-gray-400 text-lg">
                            <Link
                                href="https://www.instagram.com/sartawiproperties"
                                target="_blank"
                                className="border border-gray-700 rounded-full p-2 hover:text-white transition-colors"
                            >
                                <svg
                                    stroke="currentColor"
                                    fill="currentColor"
                                    strokeWidth="0"
                                    viewBox="0 0 448 512"
                                    height="1em"
                                    width="1em"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                                </svg>
                            </Link>
                            <Link
                                href="https://www.linkedin.com/company/sartawi-properties"
                                target="_blank"
                                className="border border-gray-700 rounded-full p-2 hover:text-white transition-colors"
                            >
                                <svg
                                    stroke="currentColor"
                                    fill="currentColor"
                                    strokeWidth="0"
                                    viewBox="0 0 448 512"
                                    height="1em"
                                    width="1em"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                                </svg>
                            </Link>
                        </div>
                        <div className="text-xs text-gray-500">
                            © {new Date().getFullYear()} — Copyright Sartawi Properties
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
