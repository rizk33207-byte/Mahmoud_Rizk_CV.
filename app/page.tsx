import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Languages from '@/components/Languages';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <div className="bg-dark-900 w-full max-w-[210mm] min-h-[297mm] shadow-2xl shadow-black/50 p-12 flex flex-col mx-auto print:shadow-none print:w-full print:max-w-none print:p-0 print:m-0 print:bg-white">
      <Hero />

      <div className="flex flex-col md:flex-row gap-12 flex-1 print:flex-row">
        {/* Left Column: Skills & Languages */}
        <div className="w-full md:w-[32%] flex-none print:w-[32%]">
          <Skills />
          <Languages />
        </div>

        {/* Right Column: Experience & Projects */}
        <div className="flex-1">
          <Experience />
          <Projects />
        </div>
      </div>
    </div>
  );
}
