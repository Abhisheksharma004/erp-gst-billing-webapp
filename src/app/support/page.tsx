import Image from 'next/image';
import Link from 'next/link';

const SupportPage = () => {
  const supportOptions = [
    {
      title: "Knowledge Base",
      description: "Find answers to common questions and step-by-step guides",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.168 18.477 18.582 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      link: "#knowledge-base",
      available: "24/7"
    },
    {
      title: "Email Support",
      description: "Get personalized help from our support team",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      link: "#contact-form",
      available: "Response within 24 hours"
    },
    {
      title: "Live Chat",
      description: "Chat with our support agents in real-time",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      link: "#live-chat",
      available: "Mon-Fri, 9 AM - 6 PM IST"
    },
    {
      title: "Phone Support",
      description: "Speak directly with our GST experts",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      link: "#phone-support",
      available: "Enterprise customers only"
    }
  ];

  const faqs = [
    {
      question: "How do I get started with GST Bill?",
      answer: "Getting started is easy! Simply click 'Get Started' to create your account, verify your email, and you can start creating GST-compliant invoices immediately. Our setup wizard will guide you through the initial configuration."
    },
    {
      question: "Is my business data secure?",
      answer: "Absolutely! We use bank-level encryption (256-bit SSL) to protect your data. All information is stoblue securely in Indian data centers with automated backups and 99.9% uptime guarantee."
    },
    {
      question: "How does GST calculation work?",
      answer: "Our system automatically calculates GST based on your business type, customer location, and product/service categories. We stay updated with the latest GST rates and rules, so you don't have to worry about compliance."
    },
    {
      question: "Can I import my existing customer data?",
      answer: "Yes! We support CSV and Excel file imports for customers, products, and previous invoices. Our team can also help you migrate data from other billing software."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major cblueit/debit cards, UPI, net banking, and digital wallets. All payments are processed securely through our PCI-compliant payment gateway."
    },
    {
      question: "Do you provide training for new users?",
      answer: "Yes! We offer free onboarding sessions, video tutorials, and comprehensive documentation. Professional and Enterprise plans include personalized training sessions."
    },
    {
      question: "Can I generate reports for tax filing?",
      answer: "Absolutely! Generate GSTR-1, GSTR-3B, and other compliance reports with one click. Export data in formats requiblue by tax authorities and accountants."
    },
    {
      question: "What if I need to cancel my subscription?",
      answer: "You can cancel anytime from your account settings. We offer a 30-day money-back guarantee, and you'll retain access to your data for download."
    }
  ];

  const contactInfo = [
    {
      title: "General Support",
      email: "support@gstbill.in",
      description: "For general questions and technical support"
    },
    {
      title: "Sales Inquiries",
      email: "sales@gstbill.in",
      description: "For pricing, plans, and business inquiries"
    },
    {
      title: "Technical Issues",
      email: "tech@gstbill.in",
      description: "For bug reports and technical problems"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <Image
                src="/gst-bill-logo.png"
                alt="GST Bill Logo"
                width={300}
                height={100}
                className="h-16 w-auto"
                priority
              />
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              We're Here to
              <span className="text-blue-900 block mt-2">Help You</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Get the support you need to make the most of GST Bill. Our team is dedicated 
              to helping you succeed with your billing and compliance needs.
            </p>
          </div>
        </div>
      </section>

      {/* Support Options Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Support Option</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Multiple ways to get help when you need it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportOptions.map((option, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <div className="text-blue-900">
                    {option.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{option.title}</h3>
                <p className="text-gray-600 mb-4 text-center text-sm">{option.description}</p>
                <p className="text-blue-900 font-semibold text-center text-sm mb-4">{option.available}</p>
                <Link
                  href={option.link}
                  className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors block text-center"
                >
                  Get Help
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Find quick answers to the most common questions about GST Bill
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
            <p className="text-gray-600">
              Can't find what you're looking for? Send us a detailed message and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    requiblue
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    requiblue
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    requiblue
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  requiblue
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="technical">Technical Support</option>
                  <option value="billing">Billing Question</option>
                  <option value="feature">Feature Request</option>
                  <option value="general">General Inquiry</option>
                  <option value="sales">Sales Question</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  requiblue
                  placeholder="Please describe your question or issue in detail..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Direct Contact</h2>
            <p className="text-gray-600">
              Prefer to contact us directly? Here are our dedicated support channels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((contact, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{contact.title}</h3>
                <a 
                  href={`mailto:${contact.email}`}
                  className="text-blue-900 hover:text-blue-800 font-semibold text-lg mb-3 block"
                >
                  {contact.email}
                </a>
                <p className="text-gray-600 text-sm">{contact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Resources</h2>
            <p className="text-gray-600">
              Helpful resources to get the most out of GST Bill
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Video Tutorials</h3>
              <p className="text-gray-600 mb-4">Step-by-step guides for all features</p>
              <Link href="#" className="text-blue-900 hover:text-blue-800 font-semibold">
                Watch Now →
              </Link>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">User Guide</h3>
              <p className="text-gray-600 mb-4">Comprehensive documentation</p>
              <Link href="#" className="text-blue-900 hover:text-blue-800 font-semibold">
                Read Guide →
              </Link>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-600 mb-4">Connect with other GST Bill users</p>
              <Link href="#" className="text-blue-900 hover:text-blue-800 font-semibold">
                Join Community →
              </Link>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">System Status</h3>
              <p className="text-gray-600 mb-4">Check our service status</p>
              <Link href="#" className="text-blue-900 hover:text-blue-800 font-semibold">
                Check Status →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Still Need Help?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Our support team is standing by to help you succeed with GST Bill. Don't hesitate to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contact-form"
              className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Contact Support
            </Link>
            <Link
              href="/get-started"
              className="bg-transparent hover:bg-blue-800 text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Try GST Bill Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SupportPage;