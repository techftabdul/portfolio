import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import { projects } from '../data';

export default function SelectedWork() {
  const homeProjects = projects.slice(0, 3);

  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 font-sans">
              Selected Work
            </h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-lg font-light leading-relaxed">
              I partner with ambitious consultants, creatives, and service businesses to create digital experiences that drive growth.
            </p>
          </div>
          <NavLink to="/work" className="hidden md:flex items-center gap-2 font-semibold text-gray-900 dark:text-white hover:text-gray-500 dark:hover:text-gray-300 transition-colors uppercase tracking-wide text-sm">
            View All Projects <ArrowUpRight size={18} />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {homeProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <NavLink to="/work" className="md:hidden mt-12 flex items-center gap-2 font-semibold text-gray-900 dark:text-white hover:text-gray-500 transition-colors uppercase tracking-wide text-sm w-full justify-center">
          View All Projects <ArrowUpRight size={18} />
        </NavLink>
      </div>
    </section>
  );
}
