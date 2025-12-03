import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Home = () => {
    const containerRef = useRef(null);
    const kiraImageRef = useRef(null);
    const welcomeRef = useRef(null);
    const subtitleRef = useRef(null);
    const descriptionRef = useRef(null);
    const buttonsRef = useRef(null);
    const decorativeRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo(
                kiraImageRef.current,
                { opacity: 0, scale: 1.1 },
                { opacity: 0.4, scale: 1, duration: 1.5 }
            );

            tl.fromTo(
                welcomeRef.current,
                { opacity: 0, y: 50, scale: 0.8 },
                { opacity: 1, y: 0, scale: 1, duration: 1 },
                '-=0.8'
            );

            tl.fromTo(
                subtitleRef.current,
                { opacity: 0, x: -50 },
                { opacity: 1, x: 0, duration: 0.8 },
                '-=0.6'
            );

            tl.fromTo(
                descriptionRef.current,
                { opacity: 0, x: 50 },
                { opacity: 1, x: 0, duration: 0.8 },
                '-=0.6'
            );

            tl.fromTo(
                buttonsRef.current.children,
                { opacity: 0, y: 30, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.2 },
                '-=0.4'
            );

            tl.fromTo(
                decorativeRef.current.children,
                { opacity: 0, scale: 0 },
                { opacity: 1, scale: 1, duration: 1.5, stagger: 0.3 },
                0
            );

            gsap.to(decorativeRef.current.children[0], {
                rotation: 360,
                duration: 20,
                repeat: -1,
                ease: 'none',
            });

            gsap.to(decorativeRef.current.children[1], {
                rotation: -360,
                duration: 25,
                repeat: -1,
                ease: 'none',
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            id="home"
            className="min-h-screen flex items-center justify-center relative overflow-hidden"
        >
            <img
                ref={kiraImageRef}
                src="/public/Images/Kira.png"
                alt="kira"
                className="absolute top-0 left-0 h-screen object-cover opacity-40 pointer-events-none"
            />

            <div ref={decorativeRef} className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-maroon-red/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-dark-maroon/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center space-y-8">
                    <h1
                        ref={welcomeRef}
                        className="text-6xl md:text-8xl lg:text-9xl font-black text-maroon-red"
                    >
                        Welcome
                    </h1>

                    <div className="space-y-4">
                        <p ref={subtitleRef} className="text-3xl md:text-5xl font-bold text-light-maroon font-death-note">
                            To isupeKIRA's Portfolio
                        </p>
                        <p
                            ref={descriptionRef}
                            className="text-xl md:text-2xl text-maroon-red/80 font-light max-w-3xl mx-auto leading-relaxed"
                        >
                            Building exceptional digital experiences that blend beauty with functionality
                        </p>
                    </div>

                    <div
                        ref={buttonsRef}
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
                    >
                        <Link
                            to="/projects"
                            className="px-10 py-4 bg-maroon-red text-gray-950 font-bold text-lg rounded-lg hover:bg-light-maroon transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-maroon-red/50 font-death-note"
                        >
                            Explore My Work
                        </Link>
                        <Link
                            to="/contact"
                            className="px-10 py-4 border-2 border-maroon-red text-maroon-red font-bold text-lg rounded-lg hover:bg-maroon-red hover:text-gray-950 transform hover:scale-105 transition-all duration-300 font-death-note"
                        >
                            Get In Touch
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
