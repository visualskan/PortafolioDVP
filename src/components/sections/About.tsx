import { motion } from 'framer-motion';
import { personalInfo, education, certifications } from '../../data/portfolioData';
import { GraduationCap, Award, MapPin, Mail } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
        >
          <h2 className="section-heading gradient-text-primary">
            Acerca de Mí
          </h2>
          <p className="section-subheading mx-auto">
            {personalInfo.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            className="glass-card card-hover"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <motion.div 
              className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center mb-5"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <MapPin className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            </motion.div>
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Ubicación</h3>
            <p className="text-gray-600 dark:text-gray-400">{personalInfo.location}</p>
          </motion.div>

          <motion.div
            className="glass-card card-hover"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <motion.div 
              className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center mb-5"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Mail className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            </motion.div>
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Email</h3>
            <a href="mailto:danesv@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors">
              danesv@gmail.com
            </a>
          </motion.div>

          <motion.div
            className="glass-card card-hover"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <motion.div 
              className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center mb-5"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Award className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            </motion.div>
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Especialidad</h3>
            <p className="text-gray-600 dark:text-gray-400">Microservicios, Cloud, Arquitectura</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <div className="flex items-center mb-6">
              <motion.div 
                className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center mr-4"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <GraduationCap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Educación</h3>
            </div>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-6"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{edu.degree}</h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">{edu.institution}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <div className="flex items-center mb-6">
              <motion.div 
                className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center mr-4"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Certificaciones</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-6"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, x: -5 }}
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{cert.name}</h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">{cert.issuer}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{cert.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
