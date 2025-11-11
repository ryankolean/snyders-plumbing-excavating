import { Phone, MapPin, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Snyder's Plumbing & Excavating</h3>
            <p className="text-gray-300 mb-4">
              Family-owned and operated for over 30 years. Licensed, insured, and committed to quality workmanship.
            </p>
            <div className="flex flex-col space-y-2 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <span className="font-semibold">Licensed Plumber</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold">Licensed Excavator</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold">Fully Insured & Bonded</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:2486738700" className="hover:text-orange-400 transition">
                    (248) 673-8700
                  </a>
                  <div className="text-sm text-gray-400">24/7 Emergency</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  3266 Warren Dr, Suite A<br />
                  Waterford, MI 48329
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:info@snydersplumbing.com" className="hover:text-orange-400 transition">
                    info@snydersplumbing.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Business Hours</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm">
                  <div>Mon-Fri: 7:00 AM - 5:00 PM</div>
                  <div>Saturday: 8:00 AM - 2:00 PM</div>
                  <div>Sunday: Emergency Only</div>
                  <div className="text-orange-400 font-semibold mt-2">24/7 Emergency Plumbing</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Emergency Plumbing</li>
              <li>Drain Cleaning</li>
              <li>Water Heater Service</li>
              <li>Pipe Repair & Replacement</li>
              <li>Sewer Line Services</li>
              <li>Septic Systems</li>
              <li>Excavating & Grading</li>
              <li>Foundation Work</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              &copy; {currentYear} Snyder's Plumbing & Excavating. All rights reserved.
            </div>
            <div className="text-gray-400 text-sm text-center md:text-right">
              Serving Waterford, Pontiac, Auburn Hills, Clarkston, White Lake & Oakland County
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="inline-block bg-blue-900 rounded-lg px-6 py-3">
            <p className="text-sm text-gray-300">
              <span className="font-semibold text-orange-400">Emergency Service:</span> Plumbing emergencies can't wait. Call <a href="tel:2486738700" className="text-white font-bold hover:text-orange-400 transition">(248) 673-8700</a> anytime, day or night.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
