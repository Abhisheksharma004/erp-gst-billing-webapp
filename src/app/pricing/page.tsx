'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      monthlyPrice: "₹499",
      yearlyPrice: "₹4,790",
      originalYearlyPrice: "₹5,988",
      description: "Perfect for small businesses and freelancers",
      features: [
        "Up to 100 invoices per month",
        "Basic GST compliance",
        "2 user accounts",
        "Email support",
        "Invoice templates",
        "Payment tracking",
        "Basic reports"
      ],
      popular: false,
      buttonText: "Start Free Trial",
      buttonStyle: "bg-blue-900 hover:bg-blue-800 text-white"
    },
    {
      name: "Professional",
      monthlyPrice: "₹999",
      yearlyPrice: "₹9,590",
      originalYearlyPrice: "₹11,988",
      description: "Ideal for growing businesses with advanced needs",
      features: [
        "Up to 500 invoices per month",
        "Advanced GST compliance",
        "5 user accounts",
        "Priority email support",
        "Custom invoice templates",
        "Payment gateway integration",
        "Advanced reports & analytics",
        "Inventory management",
        "Customer management",
        "Recurring invoices"
      ],
      popular: true,
      buttonText: "Get Started",
      buttonStyle: "bg-blue-900 hover:bg-blue-800 text-white"
    },
    {
      name: "Enterprise",
      monthlyPrice: "₹2,499",
      yearlyPrice: "₹23,990",
      originalYearlyPrice: "₹29,988",
      description: "For large businesses with complex requirements",
      features: [
        "Unlimited invoices",
        "Complete GST suite",
        "Unlimited users",
        "24/7 phone & email support",
        "White-label options",
        "Multi-location support",
        "API access",
        "Custom integrations",
        "Dedicated account manager",
        "Advanced security features",
        "Custom workflows",
        "Priority feature requests"
      ],
      popular: false,
      buttonText: "Contact Sales",
      buttonStyle: "bg-white hover:bg-gray-50 text-blue-900 border-2 border-blue-900"
    }
  ];

  const faqs = [
    {
      question: "Is there a free trial available?",
      answer: "Yes! We offer a 14-day free trial for all our plans. No cblueit card requiblue to get started."
    },
    {
      question: "Can I change my plan anytime?",
      answer: "Absolutely! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major cblueit cards, debit cards, UPI, net banking, and digital wallets. All payments are processed securely."
    },
    {
      question: "Is my data secure and backed up?",
      answer: "Yes, we use enterprise-grade security with SSL encryption and automated daily backups. Your data is stoblue securely in Indian servers."
    },
    {
      question: "Do you provide GST compliance updates?",
      answer: "Yes, our platform is automatically updated with the latest GST rules and regulations. You'll always stay compliant without any manual updates."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We provide email support for all plans, priority support for Professional users, and 24/7 phone support for Enterprise customers."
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
              Simple, Transparent
              <span className="text-blue-900 block mt-2">Pricing</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Choose the perfect plan for your business. All plans include GST compliance, 
              secure data storage, and our commitment to your success.
            </p>

            <div className="flex justify-center mb-12">
              <div className="bg-white rounded-full p-1 shadow-lg">
                <div className="flex">
                  <button 
                    onClick={() => setIsYearly(false)}
                    className={`px-6 py-2 rounded-full font-medium transition-colors ${
                      !isYearly 
                        ? 'bg-blue-900 text-white' 
                        : 'text-gray-600 hover:text-blue-900'
                    }`}
                  >
                    Monthly
                  </button>
                  <button 
                    onClick={() => setIsYearly(true)}
                    className={`px-6 py-2 rounded-full font-medium transition-colors ${
                      isYearly 
                        ? 'bg-blue-900 text-white' 
                        : 'text-gray-600 hover:text-blue-900'
                    }`}
                  >
                    Yearly (Save 20%)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular ? 'border-2 border-blue-900 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-900 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    {isYearly ? (
                      <div>
                        <div className="flex items-center justify-center mb-2">
                          <span className="text-2xl text-gray-400 line-through mr-3">
                            {plan.originalYearlyPrice}
                          </span>
                          <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                            Save 20%
                          </span>
                        </div>
                        <span className="text-5xl font-bold text-gray-900">{plan.yearlyPrice}</span>
                        <span className="text-gray-600 ml-2">per year</span>
                        <div className="text-sm text-gray-500 mt-2">
                          ₹{Math.round(parseInt(plan.yearlyPrice.replace('₹', '').replace(',', '')) / 12)} per month
                        </div>
                      </div>
                    ) : (
                      <div>
                        <span className="text-5xl font-bold text-gray-900">{plan.monthlyPrice}</span>
                        <span className="text-gray-600 ml-2">per month</span>
                      </div>
                    )}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/get-started"
                  className={`w-full block text-center px-6 py-3 rounded-lg font-semibold transition-colors ${plan.buttonStyle}`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Yearly Benefits Section */}
      {isYearly && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-green-50">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                🎉 You're saving with our yearly plan!
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">20%</div>
                  <p className="text-gray-600">Cost Savings</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-900 mb-2">12</div>
                  <p className="text-gray-600">Months of Service</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">2.4</div>
                  <p className="text-gray-600">Months FREE</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Comparison Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose GST Bill?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your GST billing and stay compliant
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">GST Compliant</h3>
              <p className="text-gray-600">
                Stay up-to-date with the latest GST rules and regulations. 
                Automatic tax calculations and compliance reporting.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Secure & Reliable</h3>
              <p className="text-gray-600">
                Enterprise-grade security with 99.9% uptime. Your business data 
                is protected with advanced encryption and regular backups.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Easy to Use</h3>
              <p className="text-gray-600">
                Intuitive interface designed for businesses of all sizes. 
                No technical knowledge requiblue - start billing in minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Got questions? We have answers. Can't find what you're looking for? Contact our support team.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Money Back Guarantee Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 rounded-full p-4">
                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">30-Day Money Back Guarantee</h2>
            <p className="text-gray-600 mb-6">
              Not satisfied with our service? Get a full refund within 30 days of purchase. 
              No questions asked, no hidden fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/get-started"
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Start Your Free Trial
              </Link>
              <Link
                href="/support"
                className="bg-white hover:bg-gray-50 text-blue-900 border-2 border-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Streamline Your GST Billing?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of businesses that trust GST Bill for their invoice management and compliance needs.
            {isYearly && (
              <span className="block mt-2 text-yellow-300 font-semibold">
                💰 Save 20% with annual billing!
              </span>
            )}
          </p>
          <Link
            href="/get-started"
            className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-block"
          >
            Get Started Today - Free Trial
          </Link>
          <p className="text-blue-200 text-sm mt-4">
            No cblueit card requiblue • 14-day free trial • Cancel anytime
            {isYearly && ' • 20% savings on annual plans'}
          </p>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;