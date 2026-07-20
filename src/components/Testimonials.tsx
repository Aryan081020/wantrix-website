import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialProps {
  name: string;
  quote: string;
}

function TestimonialCard({ name, quote }: TestimonialProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glass p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group"
    >
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all duration-500"></div>

      <div className="relative z-10">
        <div className="flex mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill="#0071e3" className="text-apple-blue" />
          ))}
        </div>
        <p className="text-apple-text text-lg mb-8 leading-relaxed">"{quote}"</p>
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mr-4"></div>
          <div>
            <div className="font-semibold text-apple-text">{name}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      quote: 'Wantrix completely changed how we approach marketing. We went from struggling to get consistent leads to scaling beyond 200 a month. Everything just works now.',
    },
    {
      name: 'Priya Sharma',
      quote: 'Finally found a team that actually understands ROI. Every campaign is tracked, optimized, and built for results. No fluff, just performance.',
    },
  ];

  return (
    <section id="results" className="py-24 bg-apple-bgAlt overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <h2 className="text-apple-headline font-heading font-bold text-center mb-4 text-apple-text">
          Trusted by Brands That Want <span className="text-apple-blue">Real Growth</span>
        </h2>
        <p className="text-apple-secondary text-xl text-center max-w-2xl mx-auto">
          Real clients. Real results. Built for scale.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
