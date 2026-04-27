import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="min-h-[100svh] flex items-center justify-center pt-24 pb-12 px-6 md:px-12 relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
      {/* Background subtle gradient */}
      <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-gradient-to-bl from-gray-100 dark:from-gray-900 to-transparent rounded-full blur-[100px] opacity-70 pointer-events-none transition-colors duration-300 will-change-transform" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ y: 30 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex py-1.5 px-3 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-300 tracking-wide uppercase w-max">
            For Creators & Businesses
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-tighter leading-[1.05] text-gray-900 dark:text-white">
            I build high<span className="text-gray-400 dark:text-gray-600" aria-hidden="true">-</span>converting websites.
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed font-light">
            I help creatives and service businesses attract, capture, and convert visitors into paying clients through high-converting websites and systems.
          </p>
          <div className="flex flex-col gap-6 mt-2">
            <div className="flex flex-wrap gap-4">
              <NavLink to="/work" className="flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium text-lg hover:bg-black dark:hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                View Work <ArrowRight size={20} />
              </NavLink>
              <div className="flex flex-col items-center sm:items-start gap-1">
                <NavLink to="/contact" className="px-8 py-4 bg-white dark:bg-gray-950 text-gray-900 dark:text-white border-2 border-gray-100 dark:border-gray-800 rounded-full font-medium text-lg hover:border-gray-200 dark:hover:border-gray-700 transition-all hover:bg-gray-50 dark:hover:bg-gray-900">
                  Book a Call
                </NavLink>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">(Free 15-min discovery)</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 font-medium">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-white dark:border-gray-950 flex items-center justify-center text-xs">⭐</div>
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-white dark:border-gray-950 flex items-center justify-center text-xs">🚀</div>
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-white dark:border-gray-950 flex items-center justify-center text-xs">💼</div>
              </div>
              <p>Trusted by ambitious creatives and consultants</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] w-full flex items-center justify-center p-4 lg:p-0"
        >
          {/* Abstract Mockup visualization */}
          <div className="bg-white dark:bg-gray-950 border-2 border-gray-100 dark:border-gray-800 shadow-2xl rounded-3xl w-full max-w-[400px] aspect-[4/5] relative overflow-hidden flex flex-col p-6 transition-colors duration-300">
            <div className="w-full flex justify-between items-center mb-8">
              <div className="w-12 h-4 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
              <div className="flex gap-2">
                <div className="w-4 h-4 rounded-full bg-gray-100 dark:bg-gray-800"></div>
                <div className="w-4 h-4 rounded-full bg-gray-100 dark:bg-gray-800"></div>
              </div>
            </div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80%" }}
              transition={{ delay: 1, duration: 0.8 }}
              className="h-10 bg-gray-900 dark:bg-gray-100 rounded-lg mb-4"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "60%" }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg mb-10"
            />

            <div className="grid grid-cols-2 gap-4 mt-auto">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="w-full h-32 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"></motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="w-full h-32 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"></motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 }} className="w-full h-32 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"></motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }} className="w-full h-32 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"></motion.div>
            </div>

            <motion.div
              animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -right-12 -bottom-12 w-48 h-48 bg-gray-100 dark:bg-gray-900 rounded-full blur-3xl opacity-50 transition-colors duration-300"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
