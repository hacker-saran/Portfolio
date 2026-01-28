import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SectionWrapperProps {
    children: React.ReactNode;
    id: string;
    className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, id, className = "" }) => {
    const { ref, controls, variants } = useScrollAnimation();

    return (
        <section id={id} ref={ref} className={`py-20 px-4 md:px-8 max-w-7xl mx-auto ${className}`}>
            <motion.div
                initial="hidden"
                animate={controls}
                variants={variants}
            >
                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;
