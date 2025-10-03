import Image from 'next/image';
import Link from 'next/link';

const DemoPage = () => {
  const demoFeatures = [
    {
      title: "Create Professional Invoices",
      description: "Generate GST-compliant invoices with your company branding in seconds",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      demo: "Try creating an invoice with sample data"
    },
    {
      title: "Automatic GST Calculations",
      description: "Let our system handle complex GST calculations including CGST, SGST, and IGST",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      demo: "See live GST calculations in action"
    },
    {
      title: "Customer Management",
      description: "Organize your customer database with complete GST details and history",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      demo: "Explore customer management features"
    },
    {
      title: "Reports & Analytics",
      description: "Generate comprehensive business reports and GST returns with ease",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      demo: "View sample reports and analytics"
    }
  ];

  const demoSteps = [
    {
      step: "1",
      title: "Sign Up for Free",
      description: "Create your GST Bill account in under 2 minutes with just your email"
    },
    {
      step: "2",
      title: "Set Up Your Business",
      description: "Add your company details, GST number, and business information"
    },
    {
      step: "3",
      title: "Create Your First Invoice",
      description: "Use our intuitive interface to generate your first GST-compliant invoice"
    },
    {
      step: "4",
      title: "Explore Advanced Features",
      description: "Discover reporting, customer management, and automation features"
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      business: "Kumar Electronics",
      location: "Mumbai",
      quote: "GST Bill has simplified our invoicing process completely. The automatic calculations save us hours every week!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      business: "Sharma Textiles",
      location: "Delhi",
      quote: "The reporting features are excellent. GSTR filing has never been this easy. Highly recommended!",
      rating: 5
    },
    {
      name: "Arjun Patel",
      business: "Patel Services",
      location: "Ahmedabad",
      quote: "Customer support is outstanding and the software is very user-friendly. Perfect for small businesses.",
      rating: 5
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
              Experience GST Bill
              <span className="text-blue-900 block mt-2">Live Demo</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              See how GST Bill can transform your billing process. Try our interactive demo 
              and discover why thousands of businesses trust us for their GST compliance needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="#interactive-demo"
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
              >
                Start Interactive Demo
              </Link>
              <Link
                href="/get-started"
                className="bg-white hover:bg-gray-50 text-blue-900 border-2 border-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Demo Preview */}
            <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-4xl mx-auto">
              <div className="bg-gray-100 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Invoice Preview</h3>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">Demo Company Pvt. Ltd.</h4>
                      <p className="text-gray-600">123 Business Street, Mumbai - 400001</p>
                      <p className="text-gray-600">GST: 27ABCDE1234F1Z5</p>
                    </div>
                    <div className="text-right">
                      <h4 className="text-lg font-bold text-blue-900">INVOICE</h4>
                      <p className="text-gray-600">INV-2024-001</p>
                      <p className="text-gray-600">Date: 25 Sep 2024</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-6">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2">Item</th>
                          <th className="text-right py-2">Qty</th>
                          <th className="text-right py-2">Rate</th>
                          <th className="text-right py-2">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="py-2">Professional Services</td>
                          <td className="text-right py-2">1</td>
                          <td className="text-right py-2">₹10,000</td>
                          <td className="text-right py-2">₹10,000</td>
                        </tr>
                      </tbody>
                    </table>
                    
                    <div className="mt-6 space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>₹10,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>CGST (9%):</span>
                        <span>₹900</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SGST (9%):</span>
                        <span>₹900</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>Total:</span>
                        <span className="text-blue-900">₹11,800</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Features Section */}
      <section id="interactive-demo" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Try These Key Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the most popular features that make GST Bill the preferblue choice for businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {demoFeatures.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <div className="text-blue-900">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <button className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  {feature.demo}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How GST Bill Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get started in just 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {demoSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-900 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Live Interactive Demo</h2>
            <p className="text-gray-600">
              Try GST Bill risk-free with our interactive demo environment
            </p>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">What You'll Experience:</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Full access to all features for 30 minutes</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Pre-loaded sample data to work with</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Guided tour of key functionalities</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">No registration or cblueit card requiblue</span>
                  </li>
                </ul>
              </div>
              
              <div className="text-center">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Ready to explore?</h4>
                  <p className="text-gray-600 mb-6">
                    Start your interactive demo session now and see why businesses love GST Bill
                  </p>
                  <button className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors w-full">
                    Launch Demo Environment
                  </button>
                  <p className="text-gray-500 text-sm mt-3">
                    Demo session lasts 30 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-gray-600">
              Real feedback from businesses using GST Bill every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.business}</p>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Demo Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Want a Personalized Demo?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Schedule a one-on-one demo with our product experts. We'll show you how GST Bill 
              can specifically address your business needs and answer all your questions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="bg-blue-50 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900">30 Minutes</h4>
                <p className="text-gray-600 text-sm">Focused session</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-50 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900">Expert Guide</h4>
                <p className="text-gray-600 text-sm">Product specialist</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-50 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900">Q&A Session</h4>
                <p className="text-gray-600 text-sm">Get all answers</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/get-started"
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Schedule Personal Demo
              </Link>
              <Link
                href="/support"
                className="bg-white hover:bg-gray-50 text-blue-900 border-2 border-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Sales Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Billing?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of businesses that have simplified their GST compliance with GST Bill. 
            Start your free trial today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-started"
              className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              href="#interactive-demo"
              className="bg-transparent hover:bg-blue-800 text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Try Demo First
            </Link>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            No cblueit card requiblue • 14-day free trial • Full feature access
          </p>
        </div>
      </section>
    </div>
  );
};

export default DemoPage;