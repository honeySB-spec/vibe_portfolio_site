import React from 'react';
import Marquee from './Marquee';

const About = () => {
    return (
        <div className="w-full">
            <div className="border-b-2 border-white">
                <Marquee text="ABOUT ME" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 min-h-screen">
                {/* Large Empty Space / Title */}
                <div className="col-span-1 md:col-span-4 p-8 md:p-12 border-r-2 border-white flex flex-col gap-12">
                    <h1 className="text-6xl md:text-8xl font-heading font-bold uppercase sticky top-32">
                        Who?
                    </h1>
                    <div className="w-full aspect-[4/5] relative overflow-hidden group border-2 border-white mt-auto sticky top-64">
                        <img
                            src="/husky.jpeg"
                            alt="Honey Singh Bisht"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-violent-red/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                </div>

                {/* Content */}
                <div className="col-span-1 md:col-span-8 p-8 md:p-24 flex flex-col justify-center">
                    <p className="text-2xl md:text-4xl leading-relaxed font-light mb-12 indent-24">
                        I am a visual storyteller disguised as a software engineer. My code doesn't just work; it performs.
                    </p>
                    <p className="text-lg md:text-xl leading-relaxed opacity-70 max-w-2xl mb-8">
                        Based in India, I specialize in crafting digital experiences that prioritize impact over convention.
                        I believe in bold typography, high contrast, and the raw beauty of the grid.
                        Minimalism isn't about having less; it's about making space for what matters.
                    </p>
                    <p className="text-lg md:text-xl leading-relaxed opacity-70 max-w-2xl">
                        When I'm not pushing pixels, I'm probably obsessing over font pairings or brutalist architecture.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
