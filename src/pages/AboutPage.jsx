import { motion } from 'framer-motion';
import { Code, PenTool, Layout, Database } from 'lucide-react';
import CTASection from '../components/CTASection';
import { Helmet } from 'react-helmet-async';

const skills = [
  {
    icon: Layout,
    title: "Web Design & Development",
    desc: "Modern, high-converting websites built for performance, clarity, and user engagement."
  },
  {
    icon: Database,
    title: "Full-Stack Systems",
    desc: "Custom web applications, booking systems, and backend integrations that streamline your business and improve client experience."
  },
  {
    icon: PenTool,
    title: "Funnel & Lead Systems",
    desc: "Conversion-focused funnels that capture leads and guide them into booking calls or taking action."
  },
  {
    icon: Code,
    title: "SEO & Performance Optimization",
    desc: "Fast, search-optimized websites that improve visibility, load speed, and user retention."
  }
];

export default function AboutPage() {
  return (
    <main className="pt-32 pb-20 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen">
      <Helmet>
        <title>About Me | TechFtAbdul</title>
        <meta name="description" content="Learn about Abdul's process as a frontend and SEO web developer focusing on robust performance and clean aesthetics." />
      </Helmet>
      <section className="px-6 md:px-12 max-w-5xl mx-auto mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex py-1 px-3 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 tracking-wide uppercase mb-8">
            About Me
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-10 leading-[1.1]">
            I am relentless in my pursuit of functional simplicity and high-end aesthetics.
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            <p>
              Founded on the belief that a website should be your hardest-working employee, I strip away the unnecessary, focusing exclusively on design elements and technical foundations that elevate your brand and drive measurable growth.
            </p>
            <p>
              My process is collaborative and transparent. I work exclusively with consultants, coaches, and service-based businesses who understand that a premium digital presence is an investment, not an expense.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-12 text-center">How I Help Businesses Grow Online</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-3xl"
            >
              <skill.icon size={30} strokeWidth={1.5} className="text-gray-900 dark:text-white mb-6" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{skill.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </main>
  );
}
