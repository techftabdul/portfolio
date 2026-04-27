import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa';
import AnimatedLogo from './AnimatedLogo';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-950 pt-20 pb-10 px-6 md:px-12 border-t border-gray-100 dark:border-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <AnimatedLogo className="text-2xl font-extrabold tracking-tighter text-gray-900 dark:text-white mb-4" />
            <p className="text-gray-500 dark:text-gray-400 max-w-sm font-light">
              High-converting websites for ambitious consultants, creators, and service-based businesses by a dedicated solopreneur.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Navigation</h2>
            <nav aria-label="Footer Navigation">
              <ul className="flex flex-col gap-4 text-gray-600 dark:text-gray-400">
                <li><NavLink to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:underline">Home</NavLink></li>
                <li><NavLink to="/work" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:underline">Selected Work</NavLink></li>
                <li><NavLink to="/about" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:underline">About Me</NavLink></li>
                <li><NavLink to="/testimonials" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:underline">Testimonials</NavLink></li>
                <li><NavLink to="/contact" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:underline">Send a DM</NavLink></li>
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Connect</h2>
            <ul className="flex gap-6 text-gray-600 dark:text-gray-400">
              <li><a href="https://twitter.com/techftabdul" target="_blank" rel="noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded p-1" aria-label="Twitter"><FaTwitter size={24} /></a></li>
              <li><a href="https://linkedin.com/in/techftabdul" target="_blank" rel="noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded p-1" aria-label="LinkedIn"><FaLinkedin size={24} /></a></li>
              <li><a href="https://github.com/techftabdul" target="_blank" rel="noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded p-1" aria-label="GitHub"><FaGithub size={24} /></a></li>
              <li><a href="https://wa.me/97455245390" target="_blank" rel="noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded p-1" aria-label="WhatsApp"><FaWhatsapp size={24} /></a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 dark:border-gray-900 text-sm text-gray-400 dark:text-gray-500">
          <p>&copy; {new Date().getFullYear()} TechFtAbdul. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <NavLink to="/privacy" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</NavLink>
            <NavLink to="/terms" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
