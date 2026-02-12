import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-black/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 text-white">
                        <span className="text-cyan-400"></span> Featured Projects
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:border-cyan-500/50 transition-all duration-300 group"
                        >
                            <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                                {/* Abstract Project Placeholder */}
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-500"></div>
                                <div className="absolute inset-0 bg-black/50"></div>

                                <h3 className="text-2xl font-bold text-white relative z-10 px-4 text-center">{project.title}</h3>
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="text-xs font-mono text-cyan-400 bg-cyan-900/20 px-2 py-1 rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <ul className="space-y-2 mb-6 text-gray-400 text-sm">
                                    {project.points.slice(0, 2).map((point, i) => ( // Show only first 2 points for brevity in card
                                        <li key={i} className="line-clamp-2">• {point}</li>
                                    ))}
                                </ul>

                                <div className="flex justify-between items-center mt-auto">
                                    <a href="#" className="flex items-center text-gray-300 hover:text-white transition-colors">
                                        <Github size={18} className="mr-2" /> Code
                                    </a>
                                    <a href="#" className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors">
                                        <ExternalLink size={18} className="mr-2" /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
