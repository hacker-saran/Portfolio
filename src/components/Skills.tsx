import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
    const { skills } = usePortfolioData();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.8 },
        show: { opacity: 1, scale: 1 }
    };

    return (
        <SectionWrapper id="skills">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Technical Skills</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(Object.entries(skills) as [string, string[]][]).map(([category, skillList], index) => (
                    <div key={index}>
                        <h3 className="text-xl font-semibold text-secondary mb-6 capitalize text-center md:text-left">
                            {category === 'aiML' ? 'AI & Machine Learning' :
                                category === 'tools' ? 'Infrastructure & Tools' :
                                    category}
                        </h3>
                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="flex flex-wrap gap-4 justify-center md:justify-start"
                        >
                            {skillList.map((skill, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={item}
                                    whileHover={{ scale: 1.1, backgroundColor: "rgba(139, 92, 246, 0.2)" }}
                                    className="px-4 py-3 glass-card rounded-lg text-gray-300 font-medium cursor-default transition-colors border border-gray-700/50 hover:border-primary/50"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Skills;
