import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden transition-colors duration-300">
        {/* Subtle background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gray-200 dark:bg-gray-800 rounded-full blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2 pointer-events-none transition-colors duration-300" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-200 dark:bg-gray-800 rounded-full blur-[80px] opacity-20 translate-y-1/2 -translate-x-1/2 pointer-events-none transition-colors duration-300" />
        
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white mb-6 leading-tight">
            Ready to elevate your <br className="hidden md:block"/> digital presence?
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-light mb-10">
            Book a discovery call to discuss your goals and see if we're the right fit to scale your consultancy or service business.
          </p>
          
          <NavLink to="/contact" className="inline-flex items-center gap-2 px-10 py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium text-lg hover:bg-black dark:hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 group">
            Start a Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </motion.div>
      </div>
    </section>
  );
}
