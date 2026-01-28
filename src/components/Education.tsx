import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const Education: React.FC = () => {
    const { education } = usePortfolioData();

    return (
        <SectionWrapper id="education">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Education</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {education.map((edu, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-6 rounded-xl hover:bg-white/5 transition-all duration-300 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <FaGraduationCap size={100} className="text-white" />
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 relative z-10">{edu.institution}</h3>
                        <p className="text-secondary font-medium mb-1 relative z-10">{edu.degree}</p>
                        <div className="flex justify-between items-center mt-4 text-sm text-gray-400 font-mono relative z-10">
                            <span>{edu.duration}</span>
                            <span className="bg-gray-800 px-2 py-1 rounded border border-gray-700">GPA: {edu.gpa}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Education;
