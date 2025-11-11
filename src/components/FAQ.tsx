import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Do you handle septic systems?',
      answer: 'Yes! We provide complete septic system services including new installations, repairs, pumping coordination, and full system replacements. Our excavating team has the equipment and expertise to handle septic projects of any size.',
    },
    {
      question: 'What excavating services do you offer?',
      answer: 'We offer comprehensive excavating services including sewer line repair and replacement, water line installation, foundation excavation, site grading, trenching, and septic system work. We own and operate a full fleet of excavating equipment to handle residential and commercial projects.',
    },
    {
      question: 'Are you licensed and insured?',
      answer: 'Absolutely. We are fully licensed as both a master plumber and excavation contractor in the State of Michigan. We carry comprehensive liability insurance and workers compensation coverage for your complete protection.',
    },
    {
      question: 'Do you offer 24/7 emergency plumbing service?',
      answer: 'Yes! We understand plumbing emergencies don\'t wait for business hours. Our emergency plumbing service is available 24 hours a day, 7 days a week. Call (248) 673-8700 anytime for immediate assistance.',
    },
    {
      question: 'How quickly can you respond to emergencies?',
      answer: 'For emergency plumbing calls in the Waterford and Oakland County area, we typically respond within 60 minutes or less. Our goal is to get to you quickly to minimize damage and get your plumbing system back to normal.',
    },
    {
      question: 'Do you provide free estimates?',
      answer: 'Yes, we provide free written estimates for all plumbing and excavating projects. We believe in transparent, honest pricing with no hidden fees. You\'ll know the cost upfront before any work begins.',
    },
    {
      question: 'Do you work on both residential and commercial properties?',
      answer: 'Yes, we serve both residential and commercial customers throughout Oakland County. Whether it\'s a home repair or a large commercial excavation project, we have the experience and equipment to handle it.',
    },
    {
      question: 'What areas do you service?',
      answer: 'We proudly serve Waterford, Pontiac, Auburn Hills, Clarkston, White Lake, West Bloomfield, and surrounding Oakland County communities. If you\'re not sure if we serve your area, give us a call and we\'ll let you know.',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="w-8 h-8 text-blue-900 mr-2" />
            <h2 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <p className="text-xl text-gray-600">
            Get answers to common questions about our plumbing and excavating services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition"
              >
                <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-blue-900 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-blue-50 rounded-lg p-8 border border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Still Have Questions?</h3>
          <p className="text-gray-700 mb-6">
            Our friendly team is here to help. Give us a call or request a free quote.
          </p>
          <a href="tel:2486738700" className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition font-bold">
            Call (248) 673-8700
          </a>
        </div>
      </div>
    </section>
  );
}
