import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Michael Thompson',
      location: 'Waterford, MI',
      rating: 5,
      text: 'Called Snyder\'s for an emergency sewer line issue. They arrived within an hour and had it fixed the same day. Professional, honest pricing, and excellent work. Highly recommend!',
    },
    {
      name: 'Sarah Johnson',
      location: 'Auburn Hills, MI',
      rating: 5,
      text: 'We needed a complete septic system replacement. Snyder\'s handled everything from permits to final inspection. The crew was professional and the site was left clean. Great experience!',
    },
    {
      name: 'David Martinez',
      location: 'Clarkston, MI',
      rating: 5,
      text: 'Used Snyder\'s for both plumbing repairs and excavation work on our property. It\'s rare to find a company that does both so well. They saved us time and money. Family-run and it shows!',
    },
    {
      name: 'Jennifer Williams',
      location: 'Pontiac, MI',
      rating: 5,
      text: 'Water heater went out on a Sunday night. Snyder\'s emergency service came out and had a new one installed by Monday morning. Fair pricing and no pressure. Will use them again.',
    },
    {
      name: 'Robert Chen',
      location: 'White Lake, MI',
      rating: 5,
      text: 'Needed excavation for a new water line to our shop. They provided a detailed estimate, showed up on time, and completed the work faster than expected. Quality work at a fair price.',
    },
    {
      name: 'Lisa Anderson',
      location: 'West Bloomfield, MI',
      rating: 5,
      text: 'Snyder\'s has handled all our plumbing needs for years. From small repairs to major projects, they\'re always professional, reliable, and reasonably priced. True local experts!',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers throughout Oakland County
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <div className="flex items-center justify-between mb-4">
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-blue-900 opacity-20" />
              </div>

              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Join Our Satisfied Customers</h3>
          <p className="text-lg text-orange-100 mb-6">
            Experience the difference of working with a trusted, family-owned plumbing and excavating company
          </p>
          <a href="tel:2486738700" className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-bold">
            Call (248) 673-8700 Today
          </a>
        </div>
      </div>
    </section>
  );
}
