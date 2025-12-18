import React from 'react';
import { Twitter, Github, Linkedin, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-violent-red selection:text-white flex flex-col border-x-2 border-white/20 max-w-[1800px] mx-auto relative shadow-[0_0_50px_rgba(255,255,255,0.05)]">

            {/* Fixed Grid Background Lines (Optional visual noise) */}
            <div className="fixed inset-0 pointer-events-none z-0 flex justify-between px-6 md:px-12 opacity-10">
                <div className="h-full w-px bg-white"></div>
                <div className="h-full w-px bg-white"></div>
                <div className="h-full w-px bg-white"></div>
            </div>

            {/* Navigation */}
            <nav className="w-full border-b-2 border-white sticky top-0 bg-black z-50 flex justify-between items-stretch h-20">
                <div className="flex items-center px-6 md:px-12 border-r-2 border-white bg-violent-red text-black">
                    <Link to="/" className="font-heading font-bold text-2xl tracking-tighter hover:skew-x-6 transition-transform uppercase">
                        HSB.
                    </Link>
                </div>

                <div className="flex-grow flex items-center justify-end">
                    <ul className="flex h-full">
                        {['Home', 'About', 'Projects'].map((item) => {
                            const path = item === 'Home' ? '/' : `/${item.toLowerCase()}`;
                            const isActive = location.pathname === path;

                            return (
                                <li key={item} className="h-full">
                                    <Link to={path}
                                        className={`h-full flex items-center px-6 md:px-10 border-l-2 border-white font-heading font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-200 text-sm md:text-base ${isActive ? 'bg-white text-black' : ''}`}>
                                        {item}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow relative z-10 w-full flex flex-col">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t-2 border-white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y-2 md:divide-y-0 md:divide-x-2 divide-white">
                    <div className="p-8 md:p-12 flex flex-col justify-between h-64 hover:bg-white/5 transition-colors">
                        <h3 className="text-xl font-heading uppercase text-gray-500">Contact</h3>
                        <a href="mailto:hello@honey.com" className="text-2xl font-bold hover:text-violent-red break-all">HELLO@HONEY.COM</a>
                    </div>

                    <div className="p-8 md:p-12 flex flex-col justify-between h-64 hover:bg-white/5 transition-colors">
                        <h3 className="text-xl font-heading uppercase text-gray-500">Socials</h3>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-violent-red transition-colors"><Twitter size={28} /></a>
                            <a href="#" className="hover:text-violent-red transition-colors"><Github size={28} /></a>
                            <a href="#" className="hover:text-violent-red transition-colors"><Linkedin size={28} /></a>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 flex flex-col justify-between h-64 col-span-1 md:col-span-2 lg:col-span-2 hover:bg-white/5 transition-colors">
                        <h3 className="text-xl font-heading uppercase text-gray-500">Location</h3>
                        <p className="text-4xl md:text-5xl font-heading font-bold uppercase leading-none">
                            Based in <br /> <span className="text-violent-red">India</span>
                        </p>
                    </div>
                </div>

                <div className="border-t-2 border-white p-4 text-center">
                    <p className="text-[10px] md:text-xs font-mono uppercase tracking-widest opacity-60">
                        © {new Date().getFullYear()} Honey Singh Bisht. All Rights Reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
