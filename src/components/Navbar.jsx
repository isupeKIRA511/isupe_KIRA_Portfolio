import { useState, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useRef(null);
    const logoRef = useRef(null);
    const menuRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(navRef.current, {
                y: -100,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            });

            gsap.from(logoRef.current, {
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                delay: 0.3,
            });

            gsap.from(menuRef.current?.children || [], {
                opacity: 0,
                y: -20,
                duration: 0.5,
                stagger: 0.1,
                ease: 'power2.out',
                delay: 0.5,
            });
        }, navRef);

        return () => ctx.revert();
    }, []);

    return (
        <nav ref={navRef} className="fixed w-full top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-maroon-red/20">
            <div className="container mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    <div ref={logoRef} className="text-3xl font-bold text-maroon-red">
                        <Link to="/" className="hover:text-light-maroon transition-colors duration-300">
                            <span className="text-white">isupe</span><span className="font-death-note">KIRA</span>
                        </Link>
                    </div>
                    <ul ref={menuRef} className="hidden md:flex space-x-8 text-lg font-death-note">
                        <li><Link to="/" className="hover:text-light-maroon transition-colors duration-300">Home</Link></li>
                        <li><Link to="/about" className="hover:text-light-maroon transition-colors duration-300">About</Link></li>
                        <li><Link to="/projects" className="hover:text-light-maroon transition-colors duration-300">Projects</Link></li>
                        <li><Link to="/contact" className="hover:text-light-maroon transition-colors duration-300">Contact</Link></li>
                    </ul>
                    <button
                        className="md:hidden text-maroon-red"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
                {isOpen && (
                    <div className="md:hidden mt-4 pb-4">
                        <ul className="flex flex-col space-y-4 text-lg font-death-note">
                            <li><Link to="/" className="block hover:text-light-maroon transition-colors duration-300" onClick={() => setIsOpen(false)}>Home</Link></li>
                            <li><Link to="/about" className="block hover:text-light-maroon transition-colors duration-300" onClick={() => setIsOpen(false)}>About</Link></li>
                            <li><Link to="/projects" className="block hover:text-light-maroon transition-colors duration-300" onClick={() => setIsOpen(false)}>Projects</Link></li>
                            <li><Link to="/contact" className="block hover:text-light-maroon transition-colors duration-300" onClick={() => setIsOpen(false)}>Contact</Link></li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
