import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index, inViewMargin = "-50px" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: inViewMargin }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      className="group cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl mb-6 bg-gray-100 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex-shrink-0">
        <motion.img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-black/5 dark:bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="flex flex-col gap-2 px-2 flex-grow">
        <p className="text-sm tracking-wide text-gray-500 dark:text-gray-400 font-medium uppercase">{project.category}</p>
        <div className="flex items-start justify-between gap-4 mt-1">
          <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors leading-tight">
            {project.title}
          </h3>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex-shrink-0 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-gray-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-gray-900 group-hover:border-gray-900 dark:group-hover:border-white transition-all duration-300">
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        {project.description && (
          <p className="text-gray-500 dark:text-gray-400 mt-2 font-light line-clamp-2">
            {project.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
