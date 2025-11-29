import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi';

const Home = () => {
    return (
        <div className="min-h-screen flex items-center pt-20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between">
                    {/* Left side - Text content */}
                    <motion.div
                        className="md:w-1/2 text-center md:text-left"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">
                            Hi, I'm <span className="text-primary-500">Your Name</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
                            Frontend Developer
                        </h2>
                        <p className="text-gray-400 mb-8 max-w-lg">
                            I build exceptional digital experiences with modern web technologies.
                            Currently focused on creating beautiful, responsive, and user-friendly applications.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a
                                href="/resume.pdf"
                                download
                                className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                            >
                                <FiDownload /> Download Resume
                            </a>

                            <div className="flex justify-center md:justify-start gap-4 mt-4 sm:mt-0">
                                <a
                                    href="https://github.com/yourusername"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 bg-dark-700 hover:bg-dark-600 rounded-full flex items-center justify-center text-2xl transition-colors"
                                >
                                    <FiGithub />
                                </a>
                                <a
                                    href="https://linkedin.com/in/yourusername"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 bg-dark-700 hover:bg-dark-600 rounded-full flex items-center justify-center text-2xl transition-colors"
                                >
                                    <FiLinkedin />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right side - Image */}
                    <motion.div
                        className="mt-12 md:mt-0 md:w-1/2 flex justify-center"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                            <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-3xl -z-10"></div>
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary-500/30">
                                {/* Replace with your image */}
                                <div className="w-full h-full bg-dark-700 flex items-center justify-center text-gray-500">
                                    Your Photo
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Home;
