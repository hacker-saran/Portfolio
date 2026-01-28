import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects: React.FC = () => {
    const { projects } = usePortfolioData();

    return (
        <SectionWrapper id="projects">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }} // Staggered animations
                        className="glass-card rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 flex flex-col h-full"
                    >
                        <div className="h-48 bg-gray-800 relative overflow-hidden group">
                            {/* Fallback pattern if image fails or while loading */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-gray-700">
                                <span className="text-4xl font-bold opacity-20">{project.name.charAt(0)}</span>
                            </div>
                            {project.image && (
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover relative z-10 transition-opacity duration-300 opacity-80 group-hover:opacity-100"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            )}

                            {/* Overlay Links */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20 backdrop-blur-sm">
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors" title="View Code">
                                    <FaGithub size={20} />
                                </a>
                                {project.live && (
                                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors" title="Live Demo">
                                        <FaExternalLinkAlt size={20} />
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                            <p className="text-gray-400 text-sm mb-4 flex-1">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.technologies.map((tech, idx) => (
                                    <span key={idx} className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-300 border border-gray-700">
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

export default Projects;
