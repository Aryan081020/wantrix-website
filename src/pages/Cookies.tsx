import { motion } from 'framer-motion';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen">
      <section className="relative py-32 overflow-hidden bg-apple-bg">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 right-20 w-96 h-96 bg-apple-blue/20 rounded-full blur-3xl"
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
              <span className="text-apple-blue">Cookie</span> Policy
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
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">What Are Cookies</h2>
                <p className="leading-relaxed mb-4">
                  Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">How We Use Cookies</h2>
                <p className="leading-relaxed mb-4">
                  We use cookies for the following purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Essential functionality and security</li>
                  <li>Remembering your preferences and settings</li>
                  <li>Understanding how visitors use our website</li>
                  <li>Improving website performance and user experience</li>
                  <li>Delivering relevant marketing content</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Types of Cookies We Use</h2>

                <div className="space-y-6">
                  <div className="glass rounded-apple p-6">
                    <h3 className="text-xl font-bold mb-3 text-apple-blue">Essential Cookies</h3>
                    <p className="leading-relaxed">
                      These cookies are necessary for the website to function properly. They enable basic features like page navigation and access to secure areas of the website.
                    </p>
                  </div>

                  <div className="glass rounded-apple p-6">
                    <h3 className="text-xl font-bold mb-3 text-apple-blue">Analytics Cookies</h3>
                    <p className="leading-relaxed">
                      We use analytics tools like Google Analytics to understand how visitors interact with our website. This helps us improve our content and user experience.
                    </p>
                  </div>

                  <div className="glass rounded-apple p-6">
                    <h3 className="text-xl font-bold mb-3 text-apple-blue">Marketing Cookies</h3>
                    <p className="leading-relaxed">
                      These cookies track your browsing habits to deliver personalized advertisements. We use platforms like Meta Pixel and Google Ads for this purpose.
                    </p>
                  </div>

                  <div className="glass rounded-apple p-6">
                    <h3 className="text-xl font-bold mb-3 text-apple-blue">Functionality Cookies</h3>
                    <p className="leading-relaxed">
                      These cookies remember your choices (such as language or region) to provide enhanced, personalized features.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Third-Party Cookies</h2>
                <p className="leading-relaxed mb-4">
                  We use services from third-party providers that may place cookies on your device:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Google Analytics:</strong> To analyze website traffic and user behavior</li>
                  <li><strong>Meta Pixel:</strong> To track conversions and build targeted audiences</li>
                  <li><strong>Google Ads:</strong> To measure ad performance and retarget visitors</li>
                  <li><strong>LinkedIn Insight Tag:</strong> For analytics and advertising on LinkedIn</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Managing Cookies</h2>
                <p className="leading-relaxed mb-4">
                  You have the right to accept or refuse cookies. You can control cookies through:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Your browser settings (most browsers allow you to refuse or delete cookies)</li>
                  <li>Opt-out tools provided by advertising platforms</li>
                  <li>Privacy settings on our website</li>
                </ul>
                <p className="leading-relaxed mt-4">
                  Note that disabling cookies may affect the functionality of our website and limit your user experience.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Cookie Duration</h2>
                <p className="leading-relaxed mb-4">
                  Cookies may be session-based (deleted when you close your browser) or persistent (remain on your device for a set period). The duration depends on the type and purpose of the cookie.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Your Consent</h2>
                <p className="leading-relaxed mb-4">
                  By using our website, you consent to our use of cookies as described in this policy. You can withdraw your consent at any time by adjusting your browser settings or contacting us.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Updates to This Policy</h2>
                <p className="leading-relaxed mb-4">
                  We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold mb-4 text-apple-blue">Contact Us</h2>
                <p className="leading-relaxed mb-4">
                  If you have questions about our use of cookies, please contact us:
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
