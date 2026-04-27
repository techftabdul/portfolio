import { motion } from 'framer-motion';

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "I dive deep into your business goals, target audience, and current digital footprint."
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Crafting a tailored blueprint for design, user experience, and SEO architecture."
  },
  {
    num: "03",
    title: "Design & Build",
    desc: "Translating strategy into high-end aesthetics and robust, performant code."
  },
  {
    num: "04",
    title: "Launch & Optimize",
    desc: "A meticulous launch protocol followed by ongoing monitoring to ensure peak performance."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-32 px-6 md:px-12 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            My Process
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-xl font-light leading-relaxed">
            A systematic, transparent approach designed to deliver results on time and above expectations.
          </p>
        </div>
        
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[40px] left-[40px] right-[40px] h-[1px] bg-gray-200 dark:bg-gray-800 z-0 transition-colors duration-300"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col"
              >
                <div className="w-[80px] h-[80px] bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center text-2xl font-bold font-mono tracking-tighter text-gray-900 dark:text-white mb-8 shadow-sm transition-colors duration-300">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-gray-900 dark:text-white">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
