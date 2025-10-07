import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function Nav() {
    const [currentSection, setCurrentSection] = useState('about');
    const sections = [
        { id: 'about', label: 'about me', color: 'text-red-400', link:'/#aboutme' },
        { id: 'experience', label: 'experience', color: 'text-yellow-400', link:'/#experience' },
        { id: 'blog', label: 'blog', color: 'text-blue-400', link:'blog' },
        { id: 'contact', label: 'contact me', color: 'text-green-400', link:'/#contactme' }
    ];
    return (
        <div>
            <nav className="fixed top-0 left-0 right-0 z-50  backdrop-blur-md  border-gray-700/50">
                <div className="w-full mx-auto px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="text-white font-mono text-lg font-bold">
                            dvidarch.dev
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            {sections.map((section, i) => (
                                <div key={section.id} className='flex gap-1 font-mono items-center'>
                                    <span className={`${section.color} text-[20px]`}>{`0${i+1}.`}</span>
                                    <a href={section.link}
                                        className={`font-mono text-[20px] transition-colors duration-200 text-slate-300 `}
                                    >
                                        {section.label}
                                    </a>
                                </div>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        {/* <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden text-white p-2"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button> */}
                    </div>
                </div>

                {/* Mobile Navigation */}
                {/* {isMobileMenuOpen && (
                    <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-700/50">
                        <div className="px-4 py-6 space-y-4">
                            {sections.map((section) => (
                                <button
                                    key={section.id}
                                    onClick={() => handleSectionChange(section.id)}
                                    className={`block w-full text-left font-mono text-lg transition-colors duration-200 ${currentSection === section.id ? section.color : 'text-gray-400'
                                        }`}
                                >
                                    {section.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )} */}
            </nav>

        </div>
    )
}

export default Nav