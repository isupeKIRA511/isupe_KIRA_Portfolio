const About = () => {
    return (
        <section id="about" className="min-h-screen flex items-center py-20 bg-gray-900/30">

            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-5xl md:text-6xl font-bold text-maroon-red animate-fade-in font-death-note">
                            About Me
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 animate-slide-left">
                            <p className="text-xl text-maroon-red/90 leading-relaxed">
                                A passionate developer and designer dedicated to creating distinctive digital experiences that combine
                                aesthetics with high performance.
                            </p>
                            <p className="text-lg text-maroon-red/70 leading-relaxed">
                                With extensive experience in web development and interface design, I focus on delivering creative
                                solutions that meet client needs and exceed their expectations.
                            </p>
                        </div>

                        <div className="relative animate-slide-right">
                            <div className="relative w-full flex justify-end" style={{ marginBottom: '-21px' }}>
                                <img
                                    src="/public/Images/Lighto.png"
                                    alt="L"
                                    className="w-auto h-72 md:h-80 opacity-40 pointer-events-none object-contain relative z-10"
                                    style={{ transform: 'translateX(20px)' }}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6 relative z-0">
                                <div
                                    className="bg-gray-900 p-6 rounded-lg border border-maroon-red/20 hover:border-maroon-red/50 transition-all duration-300">
                                    <h3 className="text-4xl font-bold text-light-maroon mb-2">0-1</h3>
                                    <p className="text-maroon-red/80">Years Experience</p>
                                </div>
                                <div
                                    className="bg-gray-900 p-6 rounded-lg border border-maroon-red/20 hover:border-maroon-red/50 transition-all duration-300">
                                    <h3 className="text-4xl font-bold text-light-maroon mb-2">6+</h3>
                                    <p className="text-maroon-red/80">Projects Completed</p>
                                </div>
                                <div
                                    className="bg-gray-900 p-6 rounded-lg border border-maroon-red/20 hover:border-maroon-red/50 transition-all duration-300">
                                    <h3 className="text-4xl font-bold text-light-maroon mb-2">NO</h3>
                                    <p className="text-maroon-red/80">Happy Clients</p>
                                </div>
                                <div
                                    className="bg-gray-900 p-6 rounded-lg border border-maroon-red/20 hover:border-maroon-red/50 transition-all duration-300">
                                    <h3 className="text-4xl font-bold text-light-maroon mb-2">100%</h3>
                                    <p className="text-maroon-red/80">Client Satisfaction</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;