import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { User, Code, Server } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 text-white">
                        <span className="text-cyan-400"></span> About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="md:w-1/2"
                    >
                        <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-cyan-400/30 transition-colors shadow-xl">
                            <p className="text-gray-300 leading-relaxed text-lg mb-6">
                                {personalInfo.summary}
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center space-x-3 text-gray-300">
                                    <User className="text-cyan-400" size={20} />
                                    <span>Full Stack Dev</span>
                                </div>
                                <div className="flex items-center space-x-3 text-gray-300">
                                    <Code className="text-purple-400" size={20} />
                                    <span>React Specialist</span>
                                </div>
                                <div className="flex items-center space-x-3 text-gray-300">
                                    <Server className="text-pink-400" size={20} />
                                    <span>Backend Architect</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="md:w-1/2 grid grid-cols-2 gap-6"
                    >
                        <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-6 rounded-2xl border border-cyan-500/30 backdrop-blur-sm">
                            <h3 className="text-3xl font-bold text-white mb-2">10+</h3>
                            <p className="text-gray-400">Projects Completed</p>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 rounded-2xl border border-purple-500/30 backdrop-blur-sm translate-y-8">
                            <h3 className="text-3xl font-bold text-white mb-2">1+</h3>
                            <p className="text-gray-400">Years Experience</p>
                        </div>
                        <div className="bg-gradient-to-br from-pink-500/20 to-red-500/20 p-6 rounded-2xl border border-pink-500/30 backdrop-blur-sm">
                            <h3 className="text-3xl font-bold text-white mb-2">5+</h3>
                            <p className="text-gray-400">Happy Clients</p>
                        </div>
                        <div className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 p-6 rounded-2xl border border-blue-500/30 backdrop-blur-sm translate-y-8">
                            <h3 className="text-3xl font-bold text-white mb-2">24/7</h3>
                            <p className="text-gray-400">Support</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
