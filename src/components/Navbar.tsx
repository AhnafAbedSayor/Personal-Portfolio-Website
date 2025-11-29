import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-800/90 backdrop-blur-md py-3' : 'py-5'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
        >
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-white">
                        Your<span className="text-primary-500">Name</span>
                    </Link>

                    <div className="hidden md:flex space-x-8">
                        {['home', 'services', 'resume', 'work', 'contact'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item === 'home' ? '' : item}`}
                                className="text-gray-300 hover:text-white transition-colors capitalize"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    <button
                        className="md:hidden text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4">
                        {['home', 'services', 'resume', 'work', 'contact'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item === 'home' ? '' : item}`}
                                className="block py-2 text-gray-300 hover:text-white transition-colors capitalize"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </motion.nav>
    );
};

export default Navbar;
