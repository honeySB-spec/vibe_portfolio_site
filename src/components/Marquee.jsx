import React from 'react';

const Marquee = ({ text, reverse = false }) => {
    return (
        <div className="relative flex overflow-hidden w-full border-y border-white bg-violent-red text-black py-2">
            <div className={`whitespace-nowrap flex gap-8 animate-marquee ${reverse ? 'flex-row-reverse' : ''}`}>
                {/* Repeat content enough times to fill screen and allow scrolling */}
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="text-4xl font-heading font-bold uppercase tracking-wider">
                        {text} •
                    </span>
                ))}
            </div>
            {/* Duplicate for seamless loop */}
            <div className={`whitespace-nowrap flex gap-8 animate-marquee absolute top-2 left-0 ${reverse ? 'flex-row-reverse' : ''}`} aria-hidden="true">
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="text-4xl font-heading font-bold uppercase tracking-wider">
                        {text} •
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Marquee;
