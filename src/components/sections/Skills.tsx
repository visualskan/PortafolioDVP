import { motion } from 'framer-motion';
import { skills } from '../../data/portfolioData';
import * as Icons from 'lucide-react';

export default function Skills() {
  const getIcon = (iconName: string) => {
    const Icon = (Icons as any)[iconName];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  return (
    <section id="skills" className="section-padding relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
        >
          <h2 className="section-heading gradient-text-primary">
            Habilidades Técnicas
          </h2>
          <p className="section-subheading mx-auto">
            Tecnologías y herramientas que utilizo en mis proyectos
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              className="glass-card card-hover"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
                <motion.div 
                  className="p-2.5 bg-primary-100 dark:bg-primary-900/40 rounded-xl mr-3"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-primary-600 dark:text-primary-400">
                    {getIcon(category.items[0].icon)}
                  </span>
                </motion.div>
                <span className="tracking-tight">{category.category}</span>
              </h3>
              
              <div className="space-y-6">
                {category.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05), duration: 0.5 }}
                  >
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <motion.span 
                        className="text-sm font-bold text-primary-600 dark:text-primary-400"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.3, type: 'spring', stiffness: 200 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="h-2.5 bg-gray-200 dark:bg-gray-700/50 rounded-full overflow-hidden relative">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 rounded-full relative"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.2, duration: 1, ease: [0.25, 1, 0.5, 1] }}
                      >
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 1.2 }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
