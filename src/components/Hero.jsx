import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { Link } from 'react-scroll';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="h-screen flex items-center justify-center relative overflow-hidden">
            <div className="container mx-auto px-6 z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-cyan-400 font-light mb-4 tracking-widest">
                        HELLO, I'M
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                            {personalInfo.name}
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        {personalInfo.role}
                    </p>

                    <div className="flex justify-center space-x-6">
                        <Link to="projects" smooth={true} duration={500}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-shadow"
                            >
                                View Work
                            </motion.button>
                        </Link>
                        <Link to="contact" smooth={true} duration={500}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 border border-cyan-400 text-cyan-400 rounded-full font-medium hover:bg-cyan-400/10 transition-colors"
                            >
                                Contact Me
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>

                {/* Anti-gravity floating elements */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 w-12 h-12 border-2 border-purple-500/30 rounded-full hidden md:block"
                />
                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 right-10 w-20 h-20 border-2 border-cyan-500/30 rounded-full hidden md:block"
                />
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full -z-10 pointer-events-none"
                />
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
            >
                <Link to="about" smooth={true} duration={500}>
                    <ArrowDown className="text-cyan-400 w-8 h-8" />
                </Link>
            </motion.div>
        </section>
    );
};

export default Hero;
