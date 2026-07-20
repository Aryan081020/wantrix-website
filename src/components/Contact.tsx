import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("https://formspree.io/f/mdapbzko", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          message: "",
        });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error submitting form. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-apple-bg">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h2 className="text-apple-headline font-heading font-bold mb-6 text-apple-text">
              Let's Talk About <span className="text-apple-blue">Your Business</span>
            </h2>
            <p className="text-apple-secondary text-lg mb-12 leading-relaxed">
              Get in touch for a free consultation. We'll discuss your goals and how we can help you grow.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-apple bg-apple-blue/10 flex items-center justify-center">
                  <Mail className="text-apple-blue" size={24} />
                </div>
                <div>
                  <div className="text-sm text-apple-secondary">Email</div>
                  <div className="font-semibold text-apple-text">info@wantrix.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-apple bg-apple-blue/10 flex items-center justify-center">
                  <Phone className="text-apple-blue" size={24} />
                </div>
                <div>
                  <div className="text-sm text-apple-secondary">Phone</div>
                  <div className="font-semibold text-apple-text">+91 95790 42648</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-apple bg-apple-blue/10 flex items-center justify-center">
                  <MapPin className="text-apple-blue" size={24} />
                </div>
                <div>
                  <div className="text-sm text-apple-secondary">Location</div>
                  <div className="font-semibold text-apple-text">Regus, Baner<br />1st Floor, Office 10</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <CheckCircle className="text-apple-blue mb-4 animate-bounce" size={64} />
                <h3 className="text-2xl font-bold mb-2 text-apple-text">Message Sent!</h3>
                <p className="text-apple-secondary">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-apple focus:border-apple-blue focus:outline-none transition-colors text-apple-text"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-apple focus:border-apple-blue focus:outline-none transition-colors text-apple-text"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-apple focus:border-apple-blue focus:outline-none transition-colors text-apple-text"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-apple focus:border-apple-blue focus:outline-none transition-colors text-apple-text"
                  />
                </div>

                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-apple focus:border-apple-blue focus:outline-none transition-colors text-apple-text"
                  >
                    <option value="">Service Interested In</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="website-design">Website Design & Development</option>
                    <option value="branding">Branding & Graphic Design</option>
                    <option value="video-editing">Video Editing & Content</option>
                    <option value="social-media">Social Media Management</option>
                    <option value="performance">Performance Marketing</option>
                    <option value="other">Other / Custom Package</option>
                  </select>
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-apple focus:border-apple-blue focus:outline-none transition-colors resize-none text-apple-text"
                  />
                </div>

                <button
                  type="submit"
                  className="apple-button-primary w-full py-4 text-lg"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
