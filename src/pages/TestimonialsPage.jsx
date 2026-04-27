import { motion } from 'framer-motion';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import { testimonials } from '../data';
import { Helmet } from 'react-helmet-async';

export default function TestimonialsPage() {
  return (
    <main className="pt-32 pb-20 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen">
      <Helmet>
        <title>Testimonials | TechFtAbdul</title>
        <meta name="description" content="Read success stories from consultants and brands I have partnered with to drive massive ROI." />
      </Helmet>
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="mb-16 text-center"
        >
          <div className="inline-flex py-1 px-3 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wide uppercase mb-8">
            Client Success
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
            Don't just take my word for it.
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            I measure my success entirely by the quantifiable growth I generate for my partners.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </section>
      
      <CTASection />
    </main>
  );
}
