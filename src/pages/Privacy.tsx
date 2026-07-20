import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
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
              <span className="text-apple-blue">Privacy</span> Policy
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
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Introduction</h2>
                <p className="leading-relaxed mb-4">
                  At Wantrix Consultancy, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Information We Collect</h2>
                <p className="leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name and contact information (email address, phone number)</li>
                  <li>Company name and business information</li>
                  <li>Project details and service inquiries</li>
                  <li>Communication preferences</li>
                  <li>Payment and billing information</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">How We Use Your Information</h2>
                <p className="leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Communicate with you about projects, updates, and promotional offers</li>
                  <li>Process transactions and send related information</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                  <li>Detect, prevent, and address technical issues</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Data Protection</h2>
                <p className="leading-relaxed mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Third-Party Services</h2>
                <p className="leading-relaxed mb-4">
                  We may use third-party services to facilitate our business operations, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Analytics tools (Google Analytics, Meta Pixel)</li>
                  <li>Advertising platforms (Google Ads, Facebook Ads)</li>
                  <li>Email marketing services</li>
                  <li>Payment processors</li>
                  <li>Cloud storage providers</li>
                </ul>
                <p className="leading-relaxed mt-4">
                  These third parties have access to your information only to perform specific tasks on our behalf and are obligated to protect your information.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Cookies and Tracking</h2>
                <p className="leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Your Rights</h2>
                <p className="leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to or restrict processing of your information</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Data Retention</h2>
                <p className="leading-relaxed mb-4">
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Changes to This Policy</h2>
                <p className="leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Contact Us</h2>
                <p className="leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy, please contact us:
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
