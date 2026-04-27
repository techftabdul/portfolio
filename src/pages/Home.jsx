import Hero from '../components/Hero';
import SelectedWork from '../components/SelectedWork';
import Services from '../components/Services';
import Process from '../components/Process';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <main>
      <Helmet>
        <title>TechFtAbdul | Building High-Converting Websites & Web Apps</title>
        <meta name="description" content="Freelance web developer building modern, high-converting websites and web apps for consultants, coaches, and service businesses." />
      </Helmet>
      <Hero />
      <SelectedWork />
      <Services />
      <Process />
      <WhyChooseUs />
      <CTASection />
    </main>
  );
}
