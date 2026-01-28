import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
    const { experience } = usePortfolioData();

    return (
        <SectionWrapper id="experience">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Experience</h2>
            <div className="relative border-l-2 border-gray-700 ml-4 md:ml-10 space-y-12">
                {experience.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-12"
                    >
                        <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-gray-900"></span>
                        <div className="glass-card p-6 rounded-xl hover:bg-white/5 transition-colors duration-300">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{exp.position}</h3>
                                    <h4 className="text-lg text-secondary">{exp.company}</h4>
                                </div>
                                <span className="text-sm text-gray-400 mt-2 md:mt-0 font-mono bg-gray-800 px-2 py-1 rounded">{exp.duration}</span>
                            </div>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
                                {exp.description.map((item, idx) => (
                                    <li key={idx} className="text-sm md:text-base">{item}</li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, idx) => (
                                    <span key={idx} className="text-xs font-medium px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Experience;
