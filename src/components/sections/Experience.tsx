import { motion } from 'framer-motion';
import { experiences } from '../../data/portfolioData';
import { Calendar } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
        >
          <h2 className="section-heading gradient-text-primary">
            Experiencia Laboral
          </h2>
          <p className="section-subheading mx-auto">
            Mi trayectoria profesional en el desarrollo de software y arquitectura de sistemas
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1.5 bg-gradient-to-b from-primary-500 via-primary-600 to-accent-500 rounded-full shadow-glow-sm" />
            
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className={`relative mb-8 md:mb-16 ${
                  index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15, duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
              >
                <div className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      className="glass-card card-hover"
                      whileHover={{ y: -8 }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-500 transition-colors">
                            {exp.position}
                          </h3>
                          <p className="text-primary-600 dark:text-primary-400 font-semibold">
                            {exp.company}
                          </p>
                        </div>
                        <motion.div 
                          className="flex items-center text-sm font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-xl"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Calendar className="w-4 h-4 mr-1.5" />
                          {exp.period}
                        </motion.div>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            className="px-3 py-1.5 text-xs font-semibold bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full border border-primary-200 dark:border-primary-800"
                            whileHover={{ scale: 1.05, y: -1 }}
                            transition={{ duration: 0.2 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                  
                  <div className={`hidden md:block md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="relative h-full">
                      <motion.div 
                        className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full border-4 border-white dark:border-gray-900 shadow-glow-sm"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 200 }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
