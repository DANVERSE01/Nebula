/**
 * Testimonials Section Component
 * Design: Customer testimonials and success stories
 * - Card-based layout
 * - Star ratings
 * - Customer avatars and details
 */
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Alex Chen',
      role: 'Founder, Protocol Labs',
      avatar: 'https://i.pravatar.cc/100?img=1',
      quote: 'Nebula transformed how we scale. The infrastructure is rock-solid and the team is incredibly responsive.',
      rating: 5,
    },
    {
      name: 'Sarah Martinez',
      role: 'CTO, Blockchain Ventures',
      avatar: 'https://i.pravatar.cc/100?img=2',
      quote: 'Best decision we made for our infrastructure. Seamless integration and exceptional support.',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'Lead Developer, Web3 Studio',
      avatar: 'https://i.pravatar.cc/100?img=3',
      quote: 'The documentation is excellent and the API is intuitive. Highly recommended for any protocol.',
      rating: 5,
    },
  ];

  return (
    <section className="w-full py-24 px-6 relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-white tracking-tighter font-manrope mb-6 leading-[1.1]">
            Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">builders</span>
          </h2>
          <p className="text-lg text-zinc-400 font-sans leading-relaxed max-w-2xl mx-auto">
            See what protocols and developers are saying about Nebula.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300"
            >
              {/* Quote */}
              <p className="text-zinc-300 font-sans leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-orange-400">★</span>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full border border-orange-500/30"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
