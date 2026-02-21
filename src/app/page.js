import Hero from "@/components/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Marquee Section */}
      <div className="h-52 bg-gradient-to-r from-black via-black to-[#222222] overflow-hidden relative">
        <div className="absolute top-1/2 -translate-y-1/2 w-full">
          <div className="flex w-max animate-marquee gap-16">
            {[
              "emaar", "Ellingto", "Deyaar", "Omniyat", "Arada", "Damac", "BInghatti", "Meraas", "Nakheel", "Azizi"
            ].map((dev, index) => (
              <div key={`${dev}-${index}`} className="relative cursor-pointer h-72 w-72 flex items-center justify-center">
                <div className="relative h-44 w-44">
                  <div className="w-full h-full flex items-center justify-center border border-gray-700/30 rounded-lg text-gray-500 uppercase text-xs">
                    {dev}
                  </div>
                </div>
              </div>
            ))}
            {/* Repeat for seamless loop */}
            {[
              "emaar", "Ellingto", "Deyaar", "Omniyat", "Arada", "Damac", "BInghatti", "Meraas", "Nakheel", "Azizi"
            ].map((dev, index) => (
              <div key={`${dev}-repeat-${index}`} className="relative cursor-pointer h-72 w-72 flex items-center justify-center">
                <div className="relative h-44 w-44">
                  <div className="w-full h-full flex items-center justify-center border border-gray-700/30 rounded-lg text-gray-500 uppercase text-xs">
                    {dev}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-black text-white px-6 py-24 sm:px-10 lg:px-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-gray-700 opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[10%] right-[5%] w-72 h-72 bg-gray-600 opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto space-y-32 z-10">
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
            <div className="flex justify-center w-full lg:w-[45%] order-2 lg:order-none transition-transform duration-300 group-hover:scale-[1.02]">
              <div className="relative aspect-[3/4] w-64 sm:w-72 md:w-80 lg:w-72 xl:w-80 rounded-2xl overflow-hidden shadow-lg border border-gray-800 bg-zinc-900 flex items-center justify-center">
                <span className="text-gray-600 font-light">Founders Image</span>
              </div>
            </div>
          </div>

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
              <div className="relative w-full h-0 pb-[75%] rounded-2xl overflow-hidden shadow-lg border border-gray-800 bg-zinc-900 flex items-center justify-center">
                <span className="text-gray-600 font-light">Our Purpose Image</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
