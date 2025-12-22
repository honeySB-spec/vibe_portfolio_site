import React, { useState } from 'react';
import { ArrowRight, Loader2, CheckCircle, XCircle } from 'lucide-react';
import Marquee from './Marquee';

const Home = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        setMessage('');

        try {
            const response = await fetch('https://email.honey05sb.workers.dev/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    emails: email,
                    listid: 'portfolio_newsletter'
                }),
            });

            if (response.ok) {
                setStatus('success');
                setMessage('Thanks for subscribing!');
                setEmail('');
                // Reset success message after 3 seconds
                setTimeout(() => {
                    setStatus('idle');
                    setMessage('');
                }, 3000);
            } else {
                setStatus('error');
                setMessage('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Subscription error:', error);
            setStatus('error');
            setMessage('Network error. Please try again.');
        }
    };

    return (
        <div className="w-full flex-grow flex flex-col">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[85vh] border-b-2 border-white">
                {/* Left Col: Massive Typography */}
                <div className="col-span-1 lg:col-span-6 p-6 md:p-12 relative flex flex-col justify-center border-r-2 border-white">
                    <h1 className="text-[15vw] lg:text-[9vw] leading-[0.8] font-heading font-bold uppercase tracking-tighter z-10 break-words mix-blend-difference">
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
                <div className="col-span-1 lg:col-span-6 flex flex-col">
                    <div className="h-1/2 w-full relative overflow-hidden border-b-2 border-white group">
                        <img
                            src="/husky.jpeg"
                            alt="Honey Singh Bisht"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-violent-red/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="flex-grow p-8 md:p-12 flex flex-col justify-center bg-white/5 hover:bg-white/10 transition-colors border-b-2 lg:border-b-0 border-white">
                        <p className="text-xl md:text-2xl font-light leading-relaxed">
                            <span className="font-heading font-bold text-violent-red">FRONTEND ENGINEER</span> <br />
                            CRAFTING DIGITAL EXPERIENCES WITH <br />
                            <span className="line-through decoration-violent-red decoration-2">MINIMALISM</span> AND <br />
                            <span className="font-bold">MAXIMUM IMPACT.</span>
                        </p>
                    </div>
                    <div className="h-[20%] bg-violent-red p-8 flex items-center justify-center overflow-hidden relative group">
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

                        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-0 border-2 border-white relative">
                            <input
                                type="email"
                                placeholder="ENTER EMAIL"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={status === 'loading' || status === 'success'}
                                className="w-full bg-transparent p-6 text-xl md:text-2xl font-bold font-heading uppercase placeholder:text-white/30 focus:outline-none focus:bg-white focus:text-black transition-colors disabled:opacity-50"
                                required
                            />
                            <button
                                type="submit"
                                disabled={status === 'loading' || status === 'success'}
                                className="w-full bg-white text-black font-heading font-bold uppercase text-2xl md:text-3xl py-6 hover:bg-violent-red hover:text-white disabled:bg-gray-400 disabled:hover:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-4 group border-t-2 border-black"
                            >
                                {status === 'loading' ? (
                                    <>
                                        Subscribing...
                                        <Loader2 size={32} className="animate-spin" />
                                    </>
                                ) : status === 'success' ? (
                                    <>
                                        Subscribed!
                                        <CheckCircle size={32} />
                                    </>
                                ) : (
                                    <>
                                        Subscribe
                                        <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                                    </>
                                )}
                            </button>

                            {status === 'error' && (
                                <div className="absolute -bottom-12 left-0 w-full text-violent-red font-bold text-sm uppercase flex items-center gap-2">
                                    <XCircle size={16} />
                                    {message}
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </section>

            <Marquee text="LATEST WORK" reverse={true} />
        </div>
    );
};

export default Home;
