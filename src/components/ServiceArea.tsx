import { MapPin, CheckCircle } from 'lucide-react';

export default function ServiceArea() {
  const cities = [
    'Waterford',
    'Pontiac',
    'Auburn Hills',
    'Clarkston',
    'White Lake',
    'West Bloomfield',
    'Bloomfield Hills',
    'Rochester',
    'Rochester Hills',
    'Lake Orion',
    'Oxford',
    'Holly',
    'Fenton',
    'Highland',
    'Commerce Township',
    'Wixom',
  ];

  return (
    <section id="service-area" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-8 h-8 text-blue-900 mr-2" />
            <h2 className="text-4xl font-bold text-gray-900">Service Area</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Proudly serving Waterford and surrounding Oakland County communities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Areas We Serve</h3>
              <div className="grid grid-cols-2 gap-4">
                {cities.map((city, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{city}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 mt-6 text-sm">
                Don't see your city listed? Give us a call! We serve additional areas throughout Oakland County.
              </p>
            </div>

            <div className="bg-blue-900 rounded-lg p-6 text-white mt-6">
              <h3 className="text-xl font-bold mb-3">Our Location</h3>
              <div className="space-y-2">
                <p className="flex items-start space-x-2">
                  <MapPin className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <span>3266 Warren Dr, Suite A<br />Waterford, MI 48329</span>
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-blue-700">
                <p className="text-sm text-blue-200">
                  Centrally located to serve all of Oakland County with fast response times
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2942.8!2d-83.3897!3d42.6603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824e96c5c5c5c5c%3A0x5c5c5c5c5c5c5c5c!2s3266%20Warren%20Dr%2C%20Waterford%20Charter%20Township%2C%20MI%2048329!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Snyder's Plumbing & Excavating Location"
                  className="w-full"
                ></iframe>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-orange-600 rounded-lg p-6 text-white text-center">
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-sm">Emergency Plumbing</div>
              </div>
              <div className="bg-blue-900 rounded-lg p-6 text-white text-center">
                <div className="text-3xl font-bold mb-2">&lt;60</div>
                <div className="text-sm">Min Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
