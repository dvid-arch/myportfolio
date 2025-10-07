import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Portfolio = () => {
    const [currentSection, setCurrentSection] = useState('about');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const sections = [
        { id: 'about', label: '01. about me', color: 'text-red-400' },
        { id: 'experience', label: '02. experience', color: 'text-yellow-400' },
        { id: 'blog', label: '03. blog', color: 'text-blue-400' },
        { id: 'contact', label: '04. contact me', color: 'text-green-400' }
    ];

    const techStack = [
        { name: 'Javascript', color: 'text-yellow-400' },
        { name: 'React', color: 'text-cyan-400' },
        { name: 'Vue.js', color: 'text-green-400' },
        { name: 'Node.js', color: 'text-green-500' },
        { name: 'Typescript', color: 'text-blue-400' },
        { name: 'PHP', color: 'text-purple-400' },
        { name: 'Golang', color: 'text-yellow-500' }
    ];

    const handleSectionChange = (sectionId) => {
        if (sectionId !== currentSection) {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentSection(sectionId);
                setIsAnimating(false);
            }, 300);
        }
        setIsMobileMenuOpen(false);
    };



    return (
        <div className={`transition-all flex flex-col md:flex-row items-center p-8 pt-32 pb-0 duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className="mb-8  flex-1 py-8">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    I'm Emmanuel Owoidighe-Abasi<span className="text-red-400">.</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl mb-4 leading-relaxed">
                    I'm a fullstack software engineer specializing in building exceptional software.
                    Currently, I am focused on building products at{' '}
                    <span className="text-green-400 font-medium">Second Company</span>.
                </p>
                <p className="text-gray-300 text-lg md:text-xl mb-8">
                    The world is better with my code in it.
                </p>
            </div>

            {/* Code Block */}
            <div className='w-full flex-1 max-w-[480px] p-4 flex justify-center'>

                <div className="w-full bg-gray-900/50 border border-gray-700/50 rounded-lg p-6 font-mono text-sm backdrop-blur-sm">
                    <div className="flex items-center mb-4">
                        <div className="flex space-x-2">
                            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="flex">
                            <span className="text-gray-500 w-8">01.</span>
                            <span className="text-gray-400">&lt;</span>
                            <span className="text-cyan-400">stack</span>
                            <span className="text-gray-400">&gt;</span>
                        </div>
                        {techStack.map((tech, index) => (
                            <div key={tech.name} className="flex">
                                <span className="text-gray-500 w-8">{String(index + 2).padStart(2, '0')}.</span>
                                <span className="text-gray-400 ml-6">&lt;</span>
                                <span className={tech.color}>{tech.name}</span>
                                <span className="text-gray-400"> /&gt;</span>
                            </div>
                        ))}
                        <div className="flex">
                            <span className="text-gray-500 w-8">{String(techStack.length + 2).padStart(2, '0')}.</span>
                            <span className="text-gray-400 ml-6">&lt;</span>
                            <span className="text-red-400">...</span>
                            <span className="text-white"> and</span>
                            <span className="text-purple-400"> many</span>
                            <span className="text-pink-400"> more</span>
                            <span className="text-gray-400">.&gt;</span>
                        </div>
                        <div className="flex">
                            <span className="text-gray-500 w-8">{String(techStack.length + 3).padStart(2, '0')}.</span>
                            <span className="text-gray-400">&lt;/</span>
                            <span className="text-cyan-400">stack</span>
                            <span className="text-gray-400">&gt;</span>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default Portfolio;