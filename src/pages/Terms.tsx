import { motion } from 'framer-motion';

export default function TermsOfService() {
  return (
    <div className="min-h-screen">
      <section className="relative py-32 overflow-hidden bg-apple-bg">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-apple-blue/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Terms of <span className="text-apple-blue">Service</span>
            </h1>
            <p className="text-apple-secondary text-lg">Last updated: April 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-apple-bg">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert max-w-none"
          >
            <div className="space-y-8 text-apple-secondary">
              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Agreement to Terms</h2>
                <p className="leading-relaxed mb-4">
                  By accessing or using the services provided by Wantrix Consultancy, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Services Overview</h2>
                <p className="leading-relaxed mb-4">
                  Wantrix Consultancy provides digital marketing, website development, branding, social media management, and related services. The specific scope of services will be outlined in individual project agreements or proposals.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Payment Terms</h2>
                <p className="leading-relaxed mb-4">
                  Payment terms are as follows:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Payment schedules will be specified in your service agreement</li>
                  <li>All fees are in the currency specified in your invoice</li>
                  <li>Late payments may incur additional charges</li>
                  <li>Refund policies are project-specific and will be outlined in your agreement</li>
                  <li>Subscription services are billed monthly or as specified</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Client Responsibilities</h2>
                <p className="leading-relaxed mb-4">
                  As a client, you agree to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide accurate and complete information</li>
                  <li>Respond to requests for feedback and approvals in a timely manner</li>
                  <li>Provide necessary access to accounts, assets, and materials</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Maintain confidentiality of login credentials and account information</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">No Guaranteed Results</h2>
                <p className="leading-relaxed mb-4">
                  While we strive to deliver exceptional results, digital marketing outcomes depend on numerous factors beyond our control. We do not guarantee specific results, rankings, traffic volumes, or revenue increases. Past performance is not indicative of future results.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Intellectual Property</h2>
                <p className="leading-relaxed mb-4">
                  Upon full payment, clients receive ownership of deliverables created specifically for their project. However, we retain the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Use work in our portfolio and case studies</li>
                  <li>Retain ownership of proprietary tools, processes, and methodologies</li>
                  <li>Use general knowledge and skills acquired during projects</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Confidentiality</h2>
                <p className="leading-relaxed mb-4">
                  We will maintain the confidentiality of your proprietary information and will not disclose it to third parties without your consent, except as required by law.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Termination</h2>
                <p className="leading-relaxed mb-4">
                  Either party may terminate services with written notice as specified in the service agreement. Upon termination:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Client is responsible for payment of all services rendered up to the termination date</li>
                  <li>We will provide deliverables completed up to that point</li>
                  <li>Recurring subscriptions can be canceled with 30 days notice</li>
                  <li>Refunds are subject to the terms in your specific agreement</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Limitation of Liability</h2>
                <p className="leading-relaxed mb-4">
                  Wantrix Consultancy shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. Our total liability shall not exceed the amount paid by you for the specific service in question.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Dispute Resolution</h2>
                <p className="leading-relaxed mb-4">
                  Any disputes arising from these terms or our services shall be resolved through good faith negotiation. If negotiation fails, disputes will be handled according to the laws of the jurisdiction specified in your service agreement.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Changes to Terms</h2>
                <p className="leading-relaxed mb-4">
                  We reserve the right to modify these Terms of Service at any time. We will notify clients of significant changes. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Contact Information</h2>
                <p className="leading-relaxed mb-4">
                  For questions about these Terms of Service, please contact us:
                </p>
                <div className="glass rounded-apple p-6 mt-4">
                  <p className="mb-2"><strong>Email:</strong> <a href="mailto:info@wantrix.com" className="text-apple-blue hover:text-apple-blue transition-colors">info@wantrix.com</a></p>
                  <p className="mb-2"><strong>Phone:</strong> +91 95790 42648</p>
                  <p><strong>Address:</strong> Regus, Baner, 1st Floor, Office 10</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
