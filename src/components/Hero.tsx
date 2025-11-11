import { Phone, FileText, Clock } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white pt-32 pb-20">
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Clock className="w-4 h-4" />
            <span>24/7 Emergency Plumbing Available</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Expert Plumbing & Excavating Services
          </h1>

          <p className="text-xl sm:text-2xl mb-4 text-blue-100">
            Serving Waterford & Oakland County for Over 30 Years
          </p>

          <p className="text-lg mb-10 text-blue-200 max-w-2xl mx-auto">
            Licensed, insured, and family-owned. From emergency repairs to complete excavation projects, we deliver quality workmanship you can trust.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:2486738700" className="flex items-center space-x-2 bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition font-bold text-lg shadow-xl w-full sm:w-auto justify-center">
              <Phone className="w-6 h-6" />
              <span>Call (248) 673-8700</span>
            </a>

            <button onClick={scrollToContact} className="flex items-center space-x-2 bg-white text-blue-900 px-8 py-4 rounded-lg hover:bg-gray-100 transition font-bold text-lg shadow-xl w-full sm:w-auto justify-center">
              <FileText className="w-6 h-6" />
              <span>Request Free Quote</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-orange-400 mb-2">30+</div>
              <div className="text-sm text-blue-100">Years Experience</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-orange-400 mb-2">Licensed</div>
              <div className="text-sm text-blue-100">& Fully Insured</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-orange-400 mb-2">Family</div>
              <div className="text-sm text-blue-100">Owned & Operated</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
