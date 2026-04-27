import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 flex flex-col justify-between h-full hover:shadow-xl dark:hover:shadow-gray-900/50 transition-all group"
    >
      <div>
        <Quote className="text-gray-200 dark:text-gray-800 mb-6 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" size={40} />
        <p className="text-xl md:text-2xl font-light text-gray-900 dark:text-gray-100 leading-relaxed mb-8">
          "{testimonial.quote}"
        </p>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden mt-auto">
           {testimonial.image ? (
             <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
           ) : (
             <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 font-semibold bg-gray-200 dark:bg-gray-800">
               {testimonial.name.charAt(0)}
             </div>
           )}
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
