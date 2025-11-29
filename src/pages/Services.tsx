import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            title: 'Web Development',
            description: 'Building responsive and interactive websites using modern web technologies.',
            icon: '💻',
        },
        {
            title: 'UI/UX Design',
            description: 'Creating intuitive and engaging user experiences with beautiful interfaces.',
            icon: '🎨',
        },
        {
            title: 'Mobile Development',
            description: 'Developing cross-platform mobile applications for iOS and Android.',
            icon: '📱',
        },
    ];

    return (
        <div className="min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl font-bold mb-4">My Services</h1>
                    <div className="w-24 h-1 bg-primary-500 mx-auto"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-dark-800 p-8 rounded-xl hover:bg-dark-700 transition-all duration-300"
                        >
                            <div className="text-4xl mb-4">{service.icon}</div>
                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-gray-400">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
