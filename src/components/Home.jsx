import React from 'react';
import { ArrowRight } from 'lucide-react';
import Marquee from './Marquee';

const Home = () => {
    return (
        <div className="w-full flex-grow flex flex-col">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[85vh] border-b-2 border-white">
                {/* Left Col: Massive Typography */}
                <div className="col-span-1 lg:col-span-8 p-6 md:p-12 relative flex flex-col justify-center border-r-2 border-white">
                    <h1 className="text-[15vw] lg:text-[11vw] leading-[0.8] font-heading font-bold uppercase tracking-tighter z-10 break-words mix-blend-difference">
                        Honey <br />
                        <span className="stroke-text hover:text-white transition-colors duration-500">Singh</span> <br />
                        Bisht
                    </h1>

                    <div className="absolute top-12 right-12 hidden lg:block animate-spin-slow">
                        {/* Decorative Element */}
                        <svg width="100" height="100" viewBox="0 0 100 100" className="fill-white">
                            <path d="M50 0L61 39L100 50L61 61L50 100L39 61L0 50L39 39L50 0Z" />
                        </svg>
                    </div>
                </div>

                {/* Right Col: Minimal text & Image placeholder */}
                <div className="col-span-1 lg:col-span-4 flex flex-col">
                    <div className="flex-grow p-8 md:p-12 flex flex-col justify-center bg-white/5 hover:bg-white/10 transition-colors border-b-2 lg:border-b-0 border-white">
                        <p className="text-xl md:text-2xl font-light leading-relaxed">
                            <span className="font-heading font-bold text-violent-red">FRONTEND ENGINEER</span> <br />
                            CRAFTING DIGITAL EXPERIENCES WITH <br />
                            <span className="line-through decoration-violent-red decoration-2">MINIMALISM</span> AND <br />
                            <span className="font-bold">MAXIMUM IMPACT.</span>
                        </p>
                    </div>
                    <div className="h-1/3 bg-violent-red p-8 flex items-center justify-center overflow-hidden relative group">
                        <p className="font-heading font-bold text-4xl lg:text-5xl text-black uppercase group-hover:scale-110 transition-transform duration-500">
                            Scroll Down
                        </p>
                    </div>
                </div>
            </section>

            <Marquee text="AVAILABLE FOR HIRE" />

            {/* Newsletter Section - Redesigned */}
            <section className="grid grid-cols-1 lg:grid-cols-2 border-b-2 border-white">
                <div className="p-8 md:p-12 border-r-2 border-white flex flex-col justify-center">
                    <h2 className="text-6xl md:text-8xl font-heading font-bold uppercase stroke-text hover:text-white transition-colors duration-300">
                        Stay <br /> Updated
                    </h2>
                </div>

                <div className="flex flex-col">
                    <div className="p-8 md:p-12 flex-grow flex flex-col justify-center">
                        <p className="mb-8 text-xl font-light opacity-80 max-w-md">
                            Join 2000+ others. No spam. Just raw design insights and code drops.
                        </p>

                        <form className="w-full flex flex-col gap-0 border-2 border-white">
                            <input
                                type="email"
                                placeholder="ENTER EMAIL"
                                className="w-full bg-transparent p-6 text-xl md:text-2xl font-bold font-heading uppercase placeholder:text-white/30 focus:outline-none focus:bg-white focus:text-black transition-colors"
                            />
                            <button className="w-full bg-white text-black font-heading font-bold uppercase text-2xl md:text-3xl py-6 hover:bg-violent-red hover:text-white transition-all duration-300 flex items-center justify-center gap-4 group border-t-2 border-black">
                                Subscribe
                                <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <Marquee text="LATEST WORK" reverse={true} />
        </div>
    );
};

export default Home;
