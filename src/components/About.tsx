import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    const { about, personal } = usePortfolioData();

    return (
        <SectionWrapper id="about" className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        {about.bio}
                    </p>
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-secondary">Core Competencies</h3>
                        <div className="flex flex-wrap gap-2">
                            {about.skillsSummary.map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-primary border border-gray-700">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="order-1 md:order-2 flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-primary via-purple-900 to-secondary p-1 shadow-2xl"
                    >
                        <div className="w-full h-full bg-gray-900 rounded-xl overflow-hidden">
                            <img
                                src={personal.image}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default About;
