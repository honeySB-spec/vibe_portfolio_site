import React from 'react';
import Marquee from './Marquee';
import { ArrowUpRight } from 'lucide-react';

const projects = [
    { id: 1, title: 'Project Alpha', category: 'E-Commerce', year: '2024' },
    { id: 2, title: 'Neon Vibe', category: 'Web App', year: '2024' },
    { id: 3, title: 'Mono Scale', category: 'Design System', year: '2023' },
    { id: 4, title: 'Brutalist Folio', category: 'Website', year: '2023' },
];

const Projects = () => {
    return (
        <div className="w-full">
            <div className="border-b-2 border-white">
                <Marquee text="SELECTED WORKS" reverse={true} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y-2 md:divide-y-0 divide-x-0 md:divide-x-2 divide-white border-b-2 border-white">
                {projects.map((project) => (
                    <div key={project.id} className="group relative min-h-[400px] p-8 md:p-12 flex flex-col justify-between hover:bg-violent-red transition-colors duration-300 border-b-2 border-white md:border-b-0 [&:nth-child(n+3)]:border-t-2 [&:nth-child(n+3)]:border-white">
                        <div className="flex justify-between items-start">
                            <span className="font-mono text-sm opacity-60 group-hover:text-black group-hover:opacity-100 transition-colors">0{project.id}</span>
                            <span className="font-mono text-sm opacity-60 group-hover:text-black group-hover:opacity-100 transition-colors">{project.year}</span>
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-4xl md:text-6xl font-heading font-bold uppercase mb-4 group-hover:text-black group-hover:translate-x-4 transition-transform duration-300">
                                {project.title}
                            </h3>
                            <p className="text-lg font-light opacity-80 group-hover:text-black group-hover:opacity-100">
                                {project.category}
                            </p>
                        </div>

                        <a href="#" className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-black text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-75">
                                <ArrowUpRight size={48} />
                            </div>
                        </a>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 md:p-24 flex items-center justify-center text-center hover:bg-violent-red hover:text-white transition-colors duration-500 cursor-pointer border-r-2 border-white group">
                    <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase group-hover:scale-110 transition-transform duration-300">View Archive</h2>
                </div>
                <div className="h-[400px] md:h-auto relative overflow-hidden group border-t-2 md:border-t-0 border-white">
                    <img
                        src="/husky.jpeg"
                        alt="Archive"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-violent-red/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            </div>
        </div>
    );
};

export default Projects;
