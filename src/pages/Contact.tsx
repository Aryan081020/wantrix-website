import { motion } from 'framer-motion';
import ContactComponent from '../components/Contact';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-32 overflow-hidden bg-apple-bg">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-apple-blue/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-80 h-80 bg-apple-blue/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              Let's <span className="text-apple-blue">Connect</span>
            </h1>
            <p className="text-apple-secondary text-xl max-w-3xl mx-auto">
              Ready to scale your business? We're here to help you dominate your market.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-apple-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="glass rounded-apple p-8 text-center group hover:border-apple-blue/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-apple bg-gradient-to-br from-apple-blue to-apple-blue flex items-center justify-center mx-auto mb-6 glow-cyan">
                <Mail className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Email Us</h3>
              <p className="text-apple-secondary mb-4">Get a response within 24 hours</p>
              <a href="mailto:info@wantrix.com" className="text-apple-blue hover:text-apple-blue transition-colors">
                info@wantrix.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-apple p-8 text-center group hover:border-apple-blue/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-apple bg-gradient-to-br from-apple-blue to-apple-blue flex items-center justify-center mx-auto mb-6 glow-violet">
                <Phone className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Call Us</h3>
              <p className="text-apple-secondary mb-4">Mon-Fri 9AM to 6PM IST</p>
              <a href="tel:+919579042648" className="text-apple-blue hover:text-apple-blue transition-colors">
                +91 95790 42648
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass rounded-apple p-8 text-center group hover:border-apple-blue/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-apple bg-gradient-to-br from-apple-blue to-apple-blue flex items-center justify-center mx-auto mb-6 glow-pink">
                <MapPin className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Visit Us</h3>
              <p className="text-apple-secondary mb-4">Our office location</p>
              <p className="text-apple-blue">Regus, Baner<br />1st Floor, Office 10</p>
            </motion.div>
          </div>
        </div>
      </section>

      <ContactComponent />

      <section className="py-16 bg-apple-bg">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-apple p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <Clock className="text-apple-blue" size={32} />
              <div>
                <h3 className="font-heading font-bold text-xl mb-1">Office Hours</h3>
                <p className="text-apple-secondary">Monday - Friday: 9:00 AM - 6:00 PM IST</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-apple-secondary mb-2">Need immediate assistance?</p>
              <p className="text-apple-blue font-bold">We typically respond within 2 hours</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
