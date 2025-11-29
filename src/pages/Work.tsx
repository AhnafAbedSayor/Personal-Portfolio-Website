import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
    {
        title: 'Project One',
        description: 'A modern web application built with React and Node.js',
        tags: ['React', 'Node.js', 'MongoDB'],
        image: '/project1.jpg',
        github: '#',
        demo: '#',
    },
    {
        title: 'Project Two',
        description: 'E-commerce platform with payment integration',
        tags: ['Next.js', 'Stripe', 'Tailwind CSS'],
        image: '/project2.jpg',
        github: '#',
        demo: '#',
    },
    {
        title: 'Project Three',
        description: 'Mobile-first responsive landing page',
        tags: ['React', 'GSAP', 'Framer Motion'],
        image: '/project3.jpg',
        github: '#',
        demo: '#',
    },
];

const Work = () => {
    return (
        <div className="min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl font-bold mb-4">My Work</h1>
                    <div className="w-24 h-1 bg-primary-500 mx-auto"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-dark-800 rounded-xl overflow-hidden group"
                        >
                            <div className="h-48 bg-dark-700 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                    <div className="flex space-x-4">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 bg-dark-600 hover:bg-dark-500 rounded-full flex items-center justify-center transition-colors"
                                            aria-label="GitHub Repository"
                                        >
                                            <FiGithub />
                                        </a>
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 bg-primary-500 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                                            aria-label="Live Demo"
                                        >
                                            <FiExternalLink />
                                        </a>
                                    </div>
                                </div>
                                <div className="w-full h-full flex items-center justify-center text-gray-500">
                                    Project Image
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-dark-700 text-sm rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Work;
