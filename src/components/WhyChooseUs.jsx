import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
  "Clean, high-end minimalist design",
  "Conversion-focused user journeys",
  "SEO-ready architecture from day one",
  "Lightning fast load speeds",
  "Mobile-first responsive approach",
  "Dedicated support & transparent communication"
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 px-6 md:px-12 bg-gray-900 dark:bg-[#050505] border border-transparent dark:border-gray-800 text-white rounded-[3rem] mx-2 md:mx-6 my-10 overflow-hidden relative transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-[1.1]">
            Why ambitious brands partner with me
          </h2>
          <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">
            I don't just build websites; I build scalable digital assets designed to position you as an authority and convert visitors into high-paying clients.
          </p>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="text-gray-400 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-300 font-medium">{reason}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        
        <div className="relative h-full min-h-[400px]">
          {/* Abstract geometric element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black rounded-[2rem] border border-gray-700 shadow-2xl overflow-hidden flex items-center justify-center"
          >
             <div className="w-[70%] h-[70%] border border-gray-700 rounded-full opacity-50 flex items-center justify-center">
                 <div className="w-[70%] h-[70%] border border-gray-700 rounded-full opacity-50 flex items-center justify-center">
                     <div className="w-[70%] h-[70%] border border-gray-700 rounded-full opacity-50"></div>
                 </div>
             </div>
             
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
               className="absolute w-3 h-3 bg-white rounded-full top-[15%] right-[25%] shadow-[0_0_20px_rgba(255,255,255,0.8)]"
             />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
