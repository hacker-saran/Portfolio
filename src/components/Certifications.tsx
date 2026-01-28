import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const Certifications: React.FC = () => {
    const { certifications, achievements } = usePortfolioData();

    return (
        <SectionWrapper id="certifications">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h2 className="text-3xl font-bold mb-8 text-white border-b border-primary/30 pb-4 inline-block">Certifications</h2>
                    <div className="space-y-6">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 rounded-xl border border-gray-700/50 hover:border-primary/50 transition-all group"
                            >
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{cert.name}</h3>
                                <p className="text-gray-400 mt-2">{cert.description}</p>
                                {cert.link && (
                                    <a
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block mt-4 text-secondary hover:text-primary text-sm font-medium transition-colors"
                                    >
                                        View Credential →
                                    </a>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-bold mb-8 text-white border-b border-secondary/30 pb-4 inline-block">Achievements & Leadership</h2>
                    <div className="space-y-6">
                        {achievements.map((achievement, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 rounded-xl border border-gray-700/50 hover:border-secondary/50 transition-all group"
                            >
                                <h3 className="text-xl font-bold text-white group-hover:text-secondary transition-colors">{achievement.title}</h3>
                                <p className="text-gray-400 mt-2">{achievement.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Certifications;
