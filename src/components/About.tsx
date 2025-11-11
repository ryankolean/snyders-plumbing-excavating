import { Shield, Award, Users, CheckCircle } from 'lucide-react';

export default function About() {
  const features = [
    { icon: Shield, title: 'Licensed & Insured', description: 'Fully licensed plumber and excavator, bonded and insured for your protection' },
    { icon: Award, title: '30+ Years Experience', description: 'Over three decades serving Waterford and Oakland County communities' },
    { icon: Users, title: 'Family Owned & Operated', description: 'Local family business committed to quality and customer satisfaction' },
    { icon: CheckCircle, title: 'Quality Workmanship Guaranteed', description: 'We stand behind our work with comprehensive service guarantees' },
  ];

  const credentials = [
    'Licensed Master Plumber',
    'Licensed Excavation Contractor',
    'Fully Insured & Bonded',
    'Workers Compensation Coverage',
    'EPA Certified',
    'Background Checked Technicians',
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Waterford's Trusted Plumbing & Excavating Experts
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Since our founding, Snyder's Plumbing & Excavating has been the go-to choice for homeowners and businesses throughout Oakland County. As a family-owned and operated business, we understand the importance of reliable service, honest pricing, and quality workmanship.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our team of licensed professionals brings decades of combined experience to every job, whether it's a simple drain cleaning or a complex excavation project. We take pride in treating every customer like family and every property like our own.
            </p>

            <div className="bg-orange-50 border-l-4 border-orange-600 p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-2">Our Promise to You</h3>
              <p className="text-gray-700">
                Honest pricing with free written estimates, professional service on every call, and guaranteed quality workmanship. We're not satisfied until you are.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{credential}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 shadow-md border border-gray-100">
                  <div className="bg-blue-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-3">Why Choose Snyder's?</h3>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <span>Upfront, honest pricing - no hidden fees</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <span>24/7 emergency plumbing response</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <span>Complete excavating equipment fleet</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <span>Residential and commercial services</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <span>Free written estimates on all projects</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
