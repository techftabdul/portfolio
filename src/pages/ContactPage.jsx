import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ContactForm from '../components/ContactForm';
import SuccessModal from '../components/SuccessModal';

export default function ContactPage() {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  return (
    <main className="pt-32 pb-20 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen relative">
      <Helmet>
        <title>Contact Me | TechFtAbdul</title>
        <meta name="description" content="Book a discovery call to discuss your goals and see if we're a fit for an upcoming app or web project." />
      </Helmet>

      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />

      <section className="px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex py-1 px-3 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wide uppercase mb-8">
              Get in Touch
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              Let's build something exceptional.
            </h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-12">
              Ready to start getting consistent clients? <br /> I’ll get back to you within 24 hours to schedule a discovery call.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 text-gray-900 dark:text-white">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Email Me</h4>
                  <a href="mailto:hello@techftabdul.com" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">hello@techftabdul.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 text-gray-900 dark:text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Direct Line</h4>
                  <a href="tel:+97455245390" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">+974 5524 5390</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 text-gray-900 dark:text-white">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Location</h4>
                  <p className="text-gray-500 dark:text-gray-400">Available globally,<br />Based remotely.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-50 dark:bg-gray-900 p-8 md:p-12 rounded-[2rem] border border-gray-100 dark:border-gray-800"
          >
            <ContactForm onSuccess={() => setIsSuccessModalOpen(true)} />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
