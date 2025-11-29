import React from 'react';

const Skills = () => {
    const skills = [
        { name: 'HTML5', color: 'blue' },
        { name: 'CSS3', color: 'purple' },
        { name: 'Tailwind CSS', color: 'blue' },
        { name: 'JavaScript', color: 'purple' },
        { name: 'React.js', color: 'blue' },
        { name: 'Next.js', color: 'purple' },
        { name: 'Git', color: 'blue' },
        { name: 'GitHub', color: 'purple' },
        { name: 'API Integration', color: 'blue' },
        { name: 'Responsive Design', color: 'purple' },
    ];

    return (
        <section className="mb-10 break-inside-avoid">
            <h3 className="text-lg text-white uppercase tracking-[1.5px] border-b border-slate-700 pb-3 mb-5 font-bold flex items-center print:text-black print:border-gray-300">
                Skills
            </h3>
            <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                    <span
                        key={skill.name}
                        className={`bg-dark-800 px-3 py-1.5 rounded text-sm font-semibold border border-slate-700 print:bg-gray-100 print:text-black print:border-gray-300 ${skill.color === 'blue' ? 'text-accent-blue' : 'text-accent-purple'
                            }`}
                    >
                        {skill.name}
                    </span>
                ))}
            </div>
        </section>
    );
};

export default Skills;
