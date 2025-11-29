import { motion } from 'framer-motion';

const Resume = () => {
    const experiences = [
        {
            role: 'Frontend Developer',
            company: 'Tech Company',
            period: '2020 - Present',
            description: 'Developing and maintaining web applications using React, TypeScript, and modern frontend technologies.'
        },
        {
            role: 'UI/UX Designer',
            company: 'Design Studio',
            period: '2018 - 2020',
            description: 'Creating user-centered designs and prototypes for various clients across different industries.'
        }
    ];

    const education = [
        {
            degree: 'Computer Science',
            institution: 'University Name',
            period: '2014 - 2018'
        }
    ];

    const skills = [
        'React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Node.js', 'Git', 'UI/UX', 'Responsive Design'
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
                    <h1 className="text-4xl font-bold mb-4">My Resume</h1>
                    <div className="w-24 h-1 bg-primary-500 mx-auto"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold mb-8">Experience</h2>
                        <div className="space-y-8">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-dark-800 p-6 rounded-xl"
                                >
                                    <h3 className="text-xl font-bold text-primary-400">{exp.role}</h3>
                                    <div className="flex items-center text-gray-400 mb-4">
                                        <span>{exp.company}</span>
                                        <span className="mx-2">•</span>
                                        <span>{exp.period}</span>
                                    </div>
                                    <p className="text-gray-300">{exp.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        <h2 className="text-2xl font-bold mt-16 mb-8">Education</h2>
                        <div className="space-y-8">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                    className="bg-dark-800 p-6 rounded-xl"
                                >
                                    <h3 className="text-xl font-bold text-primary-400">{edu.degree}</h3>
                                    <div className="flex items-center text-gray-400 mb-4">
                                        <span>{edu.institution}</span>
                                        <span className="mx-2">•</span>
                                        <span>{edu.period}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-8">Skills</h2>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className="px-4 py-2 bg-dark-800 rounded-full text-sm font-medium"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>

                        <div className="mt-12">
                            <h3 className="text-xl font-bold mb-4">Download CV</h3>
                            <a
                                href="/resume.pdf"
                                download
                                className="inline-block bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                            >
                                Download Resume
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;
