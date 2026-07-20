import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-apple-bgAlt transition-colors"
      >
        <span className="font-semibold text-lg pr-4 text-apple-text">{question}</span>
        <div className="text-apple-blue transform transition-transform duration-300">
          {isOpen ? <X size={24} /> : <Plus size={24} />}
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-8 pb-6 text-apple-secondary leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const faqs = [
    {
      question: 'How long before I see results?',
      answer: 'Most clients see progress in 30 to 60 days. Paid ads deliver leads faster, sometimes within the first week. SEO and organic growth take 3 to 4 months to really kick in.',
    },
    {
      question: 'Do you work with small businesses?',
      answer: 'Yes. We partner with startups, local businesses, and larger companies. Our Starter plan is built for growing businesses ready to scale.',
    },
    {
      question: 'What makes you different?',
      answer: 'We balance great design with actual performance. Most agencies excel at one or the other. We make sure everything we create looks good and drives results.',
    },
    {
      question: 'Do you offer custom packages?',
      answer: 'Absolutely. If our standard plans do not fit, we will build something that does. Just reach out and we will create a package for your needs and budget.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes. Monthly plans can be paused or cancelled with 30 days notice. Annual plans give you better pricing and priority support.',
    },
    {
      question: 'What industries do you work with?',
      answer: 'Real estate, e-commerce, local services, SaaS, fitness, beauty, and professional services. If you want more customers, we can help.',
    },
    {
      question: 'Do you guarantee results?',
      answer: 'We guarantee effort, transparency, and smart strategy. Results depend on your budget, competition, and market. We focus on ROI, not vanity numbers.',
    },
    {
      question: 'What tools do you use?',
      answer: 'Whatever gets the job done. Meta Ads, Google Ads, LinkedIn, SEO tools, email platforms, analytics dashboards, and custom automation.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-apple-bgAlt">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-apple-headline font-heading font-bold mb-4 text-apple-text">
            Common <span className="text-apple-blue">Questions</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
