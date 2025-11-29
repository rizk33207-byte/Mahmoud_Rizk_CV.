import React from 'react';

const Hero = () => {
    return (
        <header className="flex flex-col md:flex-row justify-between gap-8 border-b border-slate-700 pb-8 mb-10 print:flex-row print:border-gray-300">
            <div className="flex-2">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-1 tracking-tight leading-tight print:text-black">
                    Mahmoud Mohamed Rizk
                </h1>
                <h2 className="text-2xl font-semibold mb-6 uppercase tracking-wider gradient-text print:text-black">
                    Front-End Developer
                </h2>

                <div className="bg-dark-800 p-4 gradient-border-l rounded-r-md print:bg-gray-50 print:border-l-4 print:border-gray-800">
                    <span className="text-xs uppercase text-accent-blue font-bold block mb-2 print:text-gray-600">
                        Objective
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed print:text-gray-800">
                        Front-End Developer passionate about building modern and responsive web applications using React
                        & Next.js. Dedicated to creating seamless user experiences and high-performance interfaces.
                    </p>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-3 text-sm pt-2 min-w-[200px]">
                <div className="flex items-center gap-3 text-slate-300 group print:text-black">
                    <i className="fas fa-phone text-accent-blue w-5 text-center text-base print:text-black"></i>
                    <span>01067983250</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 group print:text-black">
                    <i className="fas fa-envelope text-accent-purple w-5 text-center text-base print:text-black"></i>
                    <a
                        href="mailto:rizk33207@gmail.com"
                        className="hover:text-white transition-colors"
                    >
                        rizk33207@gmail.com
                    </a>
                </div>
                <div className="flex items-center gap-3 text-slate-300 group print:text-black">
                    <i className="fas fa-map-marker-alt text-accent-blue w-5 text-center text-base print:text-black"></i>
                    <span>Al Sharqia, Awlad Saqr</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 group print:text-black">
                    <i className="fab fa-github text-accent-purple w-5 text-center text-base print:text-black"></i>
                    <a
                        href="https://github.com/rizk33207-byte"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        github.com/rizk33207-byte
                    </a>
                </div>
                <div className="flex items-center gap-3 text-slate-300 group print:text-black">
                    <i className="fas fa-globe text-accent-blue w-5 text-center text-base print:text-black"></i>
                    <a
                        href="https://my-app-lake-rho.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        my-app-lake-rho.vercel.app
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Hero;
