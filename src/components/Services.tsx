import { Wrench, Droplet, Flame, AlertCircle, Home, Truck, Shovel, Settings, MapPin, HardHat } from 'lucide-react';

export default function Services() {
  const plumbingServices = [
    { icon: AlertCircle, title: 'Emergency Repairs', description: '24/7 emergency plumbing service for urgent issues' },
    { icon: Droplet, title: 'Drain Cleaning', description: 'Professional drain and sewer cleaning services' },
    { icon: Flame, title: 'Water Heater Service', description: 'Installation, repair, and replacement of water heaters' },
    { icon: Settings, title: 'Leak Detection', description: 'Advanced technology to locate hidden leaks' },
    { icon: Wrench, title: 'Pipe Repair & Replacement', description: 'Complete pipe repair and repiping services' },
    { icon: Home, title: 'Fixture Installation', description: 'Install and repair faucets, toilets, and fixtures' },
  ];

  const excavatingServices = [
    { icon: Truck, title: 'Sewer Line Repair & Replacement', description: 'Complete sewer line services and trenchless repairs' },
    { icon: Shovel, title: 'Septic System Installation & Repair', description: 'New installations and complete septic system repairs' },
    { icon: Droplet, title: 'Water Line Installation', description: 'New water line installation and replacement' },
    { icon: HardHat, title: 'Foundation Excavation', description: 'Residential and commercial foundation work' },
    { icon: MapPin, title: 'Grading & Site Work', description: 'Professional grading and land preparation' },
    { icon: Settings, title: 'Trenching Services', description: 'Precision trenching for utilities and drainage' },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive plumbing and excavating solutions for residential and commercial properties
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Wrench className="w-8 h-8 text-blue-900 mr-3" />
            <h3 className="text-3xl font-bold text-blue-900">Plumbing Services</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plumbingServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition group">
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-900 transition">
                  <service.icon className="w-7 h-7 text-blue-900 group-hover:text-white transition" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h4>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-center mb-8">
            <Truck className="w-8 h-8 text-orange-600 mr-3" />
            <h3 className="text-3xl font-bold text-orange-600">Excavating Services</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {excavatingServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition group">
                <div className="bg-orange-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600 transition">
                  <service.icon className="w-7 h-7 text-orange-600 group-hover:text-white transition" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h4>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Full Fleet of Excavating Equipment</h3>
          <p className="text-lg text-blue-100 mb-6">
            We own and operate a complete range of excavating equipment to handle projects of any size
          </p>
          <a href="tel:2486738700" className="inline-block bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition font-bold">
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
