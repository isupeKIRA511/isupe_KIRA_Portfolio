import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailIcon from '../assets/email_icon_1764762025736.png';
import phoneIcon from '../assets/phone_icon_1764762043482.png';
import socialIcon from '../assets/social_icon_1764762063728.png';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const misaRef = useRef(null);
    const cardsRef = useRef(null);
    const buttonRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
            });

            tl.from(titleRef.current, {
                opacity: 0,
                y: -50,
                scale: 0.8,
                duration: 1,
                ease: 'back.out(1.7)',
            });

            tl.from(
                subtitleRef.current,
                {
                    opacity: 0,
                    x: -50,
                    duration: 0.8,
                    ease: 'power2.out',
                },
                '-=0.5'
            );

            tl.from(
                misaRef.current,
                {
                    opacity: 0,
                    y: -100,
                    rotation: -20,
                    scale: 0.5,
                    duration: 1.2,
                    ease: 'back.out(1.7)',
                },
                '-=0.4'
            );

            tl.from(
                cardsRef.current.children,
                {
                    opacity: 0,
                    y: 80,
                    scale: 0.5,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'back.out(1.7)',
                },
                '-=0.6'
            );

            Array.from(cardsRef.current.children).forEach((card, index) => {
                const icon = card.querySelector('img');

                gsap.from(icon, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 90%',
                    },
                    opacity: 0,
                    rotation: 180,
                    scale: 0,
                    duration: 1,
                    ease: 'back.out(1.7)',
                    delay: index * 0.15,
                });

                card.addEventListener('mouseenter', () => {
                    gsap.to(card, {
                        y: -10,
                        scale: 1.05,
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                    gsap.to(icon, {
                        rotation: 15,
                        scale: 1.2,
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        y: 0,
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                    gsap.to(icon, {
                        rotation: 0,
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                });
            });

            tl.from(
                buttonRef.current,
                {
                    opacity: 0,
                    scale: 0.5,
                    duration: 0.8,
                    ease: 'back.out(1.7)',
                },
                '-=0.4'
            );

            gsap.to(buttonRef.current, {
                scale: 1.05,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="contact" className="min-h-screen flex items-center py-20 bg-gray-900/30 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 ref={titleRef} className="text-5xl md:text-6xl font-bold text-maroon-red mb-8">Let's Start Your Project</h2>
                    <p ref={subtitleRef} className="text-2xl text-maroon-red/80 mb-12 font-death-note">Have a great idea? Let's turn it into reality</p>

                    <div className="relative w-full flex justify-center" style={{ marginBottom: '-110px' }}>
                        <img
                            ref={misaRef}
                            src="/public/Images/Misa.png"
                            alt="misa"
                            className="w-auto h-64 md:h-72 opacity-70 pointer-events-none object-contain relative z-10"
                            style={{ transform: 'translateX(-90px)' }}
                        />
                    </div>

                    <div ref={cardsRef} className="cursor-pointer grid md:grid-cols-3 gap-8 mb-12 relative z-0 pt-24">
                        <a href="mailto:isupekira511@gmail.com" aria-label="Send email to isupekira511" className="block">
                            <div className="p-6 bg-gray-900 rounded-lg border border-maroon-red/20 flex flex-col items-center hover:shadow-lg transition-shadow duration-200">
                                <img src={emailIcon} alt="Email" className="w-16 h-16 mb-4 object-contain border-radius rounded-md" />
                                <h3 className="text-xl font-bold text-light-maroon mb-2">Email</h3>
                                <p className="text-maroon-red/70">isupekira511@gmail.com</p>
                            </div>
                        </a>

                        <a href="tel:07721380351" aria-label="Call 07721380351" className="block">
                            <div className="p-6 bg-gray-900 rounded-lg border border-maroon-red/20 flex flex-col items-center hover:shadow-lg transition-shadow duration-200">
                                <img src={phoneIcon} alt="Phone" className="w-16 h-16 mb-4 object-contain border-radius rounded-md" />
                                <h3 className="text-xl font-bold text-light-maroon mb-2">Phone</h3>
                                <p className="text-maroon-red/70">07721380351</p>
                            </div>
                        </a>

                        <a href="https://instagram.com/isupeKIRA" target="_blank" rel="noopener noreferrer" aria-label="Open social profile @isupeKIRA" className="block">
                            <div className="p-6 bg-gray-900 rounded-lg border border-maroon-red/20 flex flex-col items-center hover:shadow-lg transition-shadow duration-200">
                                <img src={socialIcon} alt="Social Media" className="w-16 h-16 mb-4 object-contain border-radius rounded-md" />
                                <h3 className="text-xl font-bold text-light-maroon mb-2">Social Media</h3>
                                <p className="text-maroon-red/70">@isupeKIRA</p>
                            </div>
                        </a>
                    </div>

                    <button
                        ref={buttonRef}
                        className="px-12 py-5 bg-maroon-red text-gray-950 font-bold text-xl rounded-lg hover:bg-light-maroon transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-maroon-red/50">
                        Start Conversation Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Contact;