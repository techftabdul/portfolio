import { motion } from 'framer-motion';
import { Monitor, Code, TrendingUp, Zap } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: "Web Design & Development",
    desc: "Bespoke, high-end designs tailored to your brand, built with modern web technologies that stand out."
  },
  {
    icon: Code,
    title: "Web Applications",
    desc: "Custom interactive tools, client portals, and platforms designed to serve your business efficiently."
  },
  {
    icon: TrendingUp,
    title: "SEO Optimization",
    desc: "Technical excellence and on-page strategies to ensure you rank for keywords that actually drive revenue."
  },
  {
    icon: Zap,
    title: "Performance & UX",
    desc: "Lightning-fast load times and intuitive user journeys engineered to convert your visitors into leads."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-gray-50 dark:bg-gray-900 rounded-[3rem] mx-2 md:mx-6 my-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col text-center items-center mb-20">
          <div className="inline-flex py-1 px-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wide uppercase mb-6">
            Expertise
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Services
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            Everything you need to establish a dominant online presence. I focus only on what brings ROI.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-950 p-10 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl dark:hover:shadow-gray-900/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gray-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-gray-900 transition-colors duration-300">
                <service.icon size={26} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-gray-900 dark:text-white">{service.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-light">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
