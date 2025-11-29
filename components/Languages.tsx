import React from 'react';

const Languages = () => {
    const languages = [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Good' },
        { name: 'German', level: 'A2' },
    ];

    return (
        <section className="mb-10 break-inside-avoid">
            <h3 className="text-lg text-white uppercase tracking-[1.5px] border-b border-slate-700 pb-3 mb-5 font-bold flex items-center print:text-black print:border-gray-300">
                Languages
            </h3>
            <ul className="list-none">
                {languages.map((lang) => (
                    <li
                        key={lang.name}
                        className="flex justify-between mb-3 border-b border-dashed border-slate-700 pb-1 print:border-gray-300"
                    >
                        <span className="font-semibold text-slate-200 print:text-black">
                            {lang.name}
                        </span>
                        <span className="text-slate-400 text-sm print:text-gray-600">
                            {lang.level}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Languages;
