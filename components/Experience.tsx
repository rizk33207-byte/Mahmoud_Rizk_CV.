import React from 'react';

const Experience = () => {
    const experiences = [
        {
            title: 'Freelance Full Stack Developer',
            company: 'Self-Employed',
            period: '2022 - Present',
            description: [
                'Successfully completed 50+ projects for various clients, ensuring 100% satisfaction.',
                'Developed custom websites and web applications using modern technologies like React and Next.js.',
                'Designed intuitive and visually appealing user interfaces focusing on UX best practices.',
                'Optimized website performance for better speed and SEO rankings.',
                'Managed full project lifecycles from requirements gathering to deployment and maintenance.',
            ],
        },
    ];

    return (
        <section className="mb-10 break-inside-avoid">
            <h3 className="text-lg text-white uppercase tracking-[1.5px] border-b border-slate-700 pb-3 mb-5 font-bold flex items-center print:text-black print:border-gray-300">
                Experience
            </h3>
            {experiences.map((exp, index) => (
                <div key={index} className="mb-8 relative">
                    <div className="flex justify-between items-baseline mb-1">
                        <h4 className="text-xl font-bold text-white print:text-black">
                            {exp.title}
                        </h4>
                        <span className="text-sm text-white bg-linear-to-r from-accent-blue to-accent-purple px-2 py-0.5 rounded-full font-semibold print:bg-none print:text-black print:border print:border-black">
                            {exp.period}
                        </span>
                    </div>
                    <p className="text-base text-accent-blue font-semibold mb-3 print:text-black">
                        {exp.company}
                    </p>
                    <ul className="list-none space-y-2 text-slate-300 print:text-black">
                        {exp.description.map((item, i) => (
                            <li
                                key={i}
                                className="relative pl-5 before:content-['•'] before:text-accent-purple before:font-bold before:absolute before:left-0 print:before:text-black"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
};

export default Experience;
