import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: 'Portfolio Website',
            link: 'https://my-app-lake-rho.vercel.app/',
            description:
                'A personal portfolio website built using Next.js and Tailwind CSS to showcase my skills and projects. Features a modern, responsive design and high performance.',
            color: 'blue',
        },
        {
            title: 'E-Commerce Storefront',
            link: 'https://e-commerce-storefront-design-6jrn.vercel.app/',
            description:
                'A modern UI design for an e-commerce store built using V0AI and Next.js. Includes responsive design, product layouts, and a clean user interface.',
            color: 'purple',
        },
    ];

    return (
        <section className="mb-10 break-inside-avoid">
            <h3 className="text-lg text-white uppercase tracking-[1.5px] border-b border-slate-700 pb-3 mb-5 font-bold flex items-center print:text-black print:border-gray-300">
                Key Projects
            </h3>

            {projects.map((project, index) => (
                <div
                    key={index}
                    className={`bg-dark-800 border border-slate-700 rounded-md p-5 mb-6 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 break-inside-avoid print:bg-white print:border-gray-300 print:shadow-none ${project.color === 'blue'
                            ? 'hover:shadow-accent-blue/10 hover:border-accent-blue'
                            : 'hover:shadow-accent-purple/10 hover:border-accent-purple'
                        }`}
                >
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="text-lg font-bold text-white print:text-black">
                            {project.title}
                        </h4>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-xs font-semibold border px-2 py-0.5 rounded transition-colors print:text-black print:border-black ${project.color === 'blue'
                                    ? 'text-accent-blue border-accent-blue hover:bg-accent-blue hover:text-white'
                                    : 'text-accent-purple border-accent-purple hover:bg-accent-purple hover:text-white'
                                }`}
                        >
                            Live Demo
                        </a>
                    </div>
                    <p className="text-sm text-slate-300 print:text-black">
                        {project.description}
                    </p>
                </div>
            ))}
        </section>
    );
};

export default Projects;
