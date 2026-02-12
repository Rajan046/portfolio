import React from 'react';
import { motion } from 'framer-motion';
import { experience, education } from '../data';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 text-white">
                        <span className="text-cyan-400"></span> Experience & Education
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Work Experience */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-white flex items-center mb-6">
                            <Briefcase className="mr-3 text-cyan-400" /> Work Experience
                        </h3>
                        {experience.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-8 border-l-2 border-cyan-500/30"
                            >
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,:182,212,0.8)]"></div>
                                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-r-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                                        <h4 className="text-xl font-bold text-white">{job.role}</h4>
                                        <span className="text-cyan-300 text-sm font-mono flex items-center">
                                            <Calendar size={14} className="mr-1" /> {job.date}
                                        </span>
                                    </div>
                                    <h5 className="text-lg text-purple-300 mb-4 flex items-center">
                                        {job.company} <span className="text-gray-500 text-sm ml-2 flex items-center"><MapPin size={12} className="mr-1" />{job.location}</span>
                                    </h5>
                                    <ul className="list-disc list-inside space-y-2 text-gray-400">
                                        {job.points.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Education */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-white flex items-center mb-6">
                            <GraduationCap className="mr-3 text-purple-400" /> Education
                        </h3>
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-8 border-l-2 border-purple-500/30"
                            >
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-r-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                                        <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                                        <span className="text-purple-300 text-sm font-mono flex items-center">
                                            <Calendar size={14} className="mr-1" /> {edu.date}
                                        </span>
                                    </div>
                                    <h5 className="text-lg text-gray-300 mb-2 flex items-center">
                                        {edu.institution} <span className="text-gray-500 text-sm ml-2 flex items-center"><MapPin size={12} className="mr-1" />{edu.location}</span>
                                    </h5>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
