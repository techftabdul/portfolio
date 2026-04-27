import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import CTASection from '../components/CTASection';
import { projects } from '../data';
import { Helmet } from 'react-helmet-async';

export default function WorkPage() {
  return (
    <main className="pt-32 pb-20 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen">
      <Helmet>
        <title>Selected Work | TechFtAbdul</title>
        <meta name="description" content="Browse my portfolio of digital assets built for conversion and designed for ambitious consultants and businesses." />
      </Helmet>
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="mb-16"
        >
          <div className="inline-flex py-1 px-3 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wide uppercase mb-8">
            Portfolio
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Selected Work
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            A showcase of digital experiences engineered for lead generation, built with scalable architectures and premium minimalist aesthetics.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-16">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} inViewMargin="-20px" />
          ))}
        </div>
      </section>
      
      <CTASection />
    </main>
  );
}
