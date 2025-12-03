import designIcon from '../assets/design_icon_1764761958625.png';
import webDevIcon from '../assets/web_dev_icon_1764761980677.png';
import webAppIcon from '../assets/web_app_icon_1764762007221.png';

const Projects = () => {
    return (
        <section id="projects" className="min-h-screen py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-5xl md:text-6xl font-bold text-maroon-red mb-12 text-center animate-fade-in font-death-note">Projects</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    <div
                        className="group bg-gray-900 rounded-xl overflow-hidden border border-maroon-red/20 hover:border-maroon-red/60 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up">
                        <div className="h-48 bg-gradient-to-br from-maroon-red/20 to-dark-maroon/20 flex items-center justify-center p-6">
                            <img src={designIcon} alt="Design Project" className="h-full object-contain border-radius rounded-md" />
                        </div>
                        <div className="p-6 space-y-3">
                            <h3 className="text-2xl font-bold text-light-maroon">Design Project</h3>
                            <p className="text-maroon-red/70">Modern and attractive user interface for mobile application</p>
                            <button className="text-maroon-red hover:text-light-maroon font-semibold">View More →</button>
                        </div>
                    </div>

                    <div
                        className="group bg-gray-900 rounded-xl overflow-hidden border border-maroon-red/20 hover:border-maroon-red/60 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up animation-delay-200">
                        <div className="h-48 bg-gradient-to-br from-maroon-red/20 to-dark-maroon/20 flex items-center justify-center p-6">
                            <img src={webDevIcon} alt="Web Development" className="h-full object-contain border-radius rounded-md" />
                        </div>
                        <div className="p-6 space-y-3">
                            <h3 className="text-2xl font-bold text-light-maroon">Web Development</h3>
                            <p className="text-maroon-red/70">Complete e-commerce platform with latest technologies</p>
                            <button className="text-maroon-red hover:text-light-maroon font-semibold">View More →</button>
                        </div>
                    </div>

                    <div
                        className="group bg-gray-900 rounded-xl overflow-hidden border border-maroon-red/20 hover:border-maroon-red/60 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up animation-delay-400">
                        <div className="h-48 bg-gradient-to-br from-maroon-red/20 to-dark-maroon/20 flex items-center justify-center p-6">
                            <img src={webAppIcon} alt="Web Application" className="h-full object-contain border-radius rounded-md" />
                        </div>
                        <div className="p-6 space-y-3">
                            <h3 className="text-2xl font-bold text-light-maroon">Web Application</h3>
                            <p className="text-maroon-red/70">Advanced and user-friendly content management system</p>
                            <button className="text-maroon-red hover:text-light-maroon font-semibold">View More →</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
