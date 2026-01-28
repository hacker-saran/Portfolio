import React, { useState, useRef } from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCopy, FaCheck } from 'react-icons/fa';
// import emailjs from '@emailjs/browser';

const Contact: React.FC = () => {
    const { personal } = usePortfolioData();
    const formRef = useRef<HTMLFormElement>(null);
    const [copied, setCopied] = useState(false);
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(personal.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);

        // Simulate EmailJS sending
        // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current!, 'YOUR_PUBLIC_KEY')
        setTimeout(() => {
            setSending(false);
            setSent(true);
            if (formRef.current) formRef.current.reset();
            setTimeout(() => setSent(false), 5000);
        }, 1500);
    };

    return (
        <SectionWrapper id="contact" className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Get In Touch</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Contact Info */}
                <div className="space-y-8">
                    <p className="text-gray-300 text-lg leading-relaxed">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="glass-card p-6 rounded-xl space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                            <span className="text-gray-300 break-all">{personal.email}</span>
                            <button
                                onClick={handleCopyEmail}
                                className="ml-4 p-2 text-primary hover:text-white transition-colors"
                                title="Copy Email"
                            >
                                {copied ? <FaCheck /> : <FaCopy />}
                            </button>
                        </div>
                        <div className="flex items-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                            <span className="text-gray-300">{personal.location}</span>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                        <input
                            type="text"
                            name="user_name"
                            id="name"
                            required
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-white transition-all"
                            placeholder="Saran Ravichandran"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                        <input
                            type="email"
                            name="user_email"
                            id="email"
                            required
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-white transition-all"
                            placeholder="rsaran2424@gmail.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                        <textarea
                            name="message"
                            id="message"
                            rows={4}
                            required
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-white transition-all resize-none"
                            placeholder="Your message..."
                        ></textarea>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={sending}
                        className={`w-full py-3 px-6 rounded-lg font-medium text-white flex items-center justify-center gap-2 transition-all ${sent ? 'bg-green-600' : 'bg-gradient-to-r from-primary to-secondary'
                            } disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary/25`}
                    >
                        {sending ? 'Sending...' : sent ? 'Message Sent!' : (
                            <>
                                Send Message <FaPaperPlane className="text-sm" />
                            </>
                        )}
                    </motion.button>
                </form>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
