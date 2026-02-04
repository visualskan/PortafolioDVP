import { motion } from 'framer-motion';
import Navbar from './components/ui/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Footer from './components/ui/Footer';
import Stats from './components/ui/Stats';
import { stats } from './data/portfolioData';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        <motion.div
          className="py-12 md:py-16 glass-effect"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
        >
          <Stats stats={stats} />
        </motion.div>
        
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
