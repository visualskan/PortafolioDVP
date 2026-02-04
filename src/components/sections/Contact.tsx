import { useState } from 'react';
import { motion } from 'framer-motion';
import { contactInfo } from '../../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
        >
          <h2 className="section-heading gradient-text-primary">
            Contáctame
          </h2>
          <p className="section-subheading mx-auto">
            ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <div className="space-y-6">
              <motion.a
                href={`mailto:${contactInfo.email}`}
                className="glass-card card-hover p-6 flex items-center gap-4 group"
                whileHover={{ x: 8 }}
              >
                <motion.div 
                  className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</p>
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                    {contactInfo.email}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={`tel:${contactInfo.phone}`}
                className="glass-card card-hover p-6 flex items-center gap-4 group"
                whileHover={{ x: 8 }}
              >
                <motion.div 
                  className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Teléfono</p>
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                    {contactInfo.phone}
                  </p>
                </div>
              </motion.a>

              <motion.div
                className="glass-card card-hover p-6 flex items-center gap-4 group"
                whileHover={{ x: 8 }}
              >
                <motion.div 
                  className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Ubicación</p>
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                    {contactInfo.location}
                  </p>
                </div>
              </motion.div>

              <motion.a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card card-hover p-6 flex items-center gap-4 group"
                whileHover={{ x: 8 }}
              >
                <motion.div 
                  className="w-14 h-14 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Linkedin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">LinkedIn</p>
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                    Ver Perfil
                  </p>
                </div>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10">
              <div className="mb-6">
                <label 
                  htmlFor="name" 
                  className={`block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300 ${
                    focusedField === 'name' ? 'text-primary-600 dark:text-primary-400' : ''
                  }`}
                >
                  Nombre Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={handleBlur}
                  required
                  className={`input-field transition-all duration-300 ${
                    focusedField === 'name' ? 'ring-2 ring-primary-500 border-primary-500' : ''
                  }`}
                  placeholder="Tu nombre"
                />
              </div>

              <div className="mb-6">
                <label 
                  htmlFor="email" 
                  className={`block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300 ${
                    focusedField === 'email' ? 'text-primary-600 dark:text-primary-400' : ''
                  }`}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={handleBlur}
                  required
                  className={`input-field transition-all duration-300 ${
                    focusedField === 'email' ? 'ring-2 ring-primary-500 border-primary-500' : ''
                  }`}
                  placeholder="tu@email.com"
                />
              </div>

              <div className="mb-8">
                <label 
                  htmlFor="message" 
                  className={`block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300 ${
                    focusedField === 'message' ? 'text-primary-600 dark:text-primary-400' : ''
                  }`}
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={handleBlur}
                  required
                  rows={5}
                  className={`input-field transition-all duration-300 resize-none ${
                    focusedField === 'message' ? 'ring-2 ring-primary-500 border-primary-500' : ''
                  }`}
                  placeholder="Cuéntame sobre tu proyecto..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="btn-primary w-full flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Enviando...
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Mensaje Enviado
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Mensaje
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
