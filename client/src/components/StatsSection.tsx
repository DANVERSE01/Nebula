/**
 * Stats Section Component
 * Design: Display key metrics and achievements
 * - Large typography for impact
 * - Grid layout with stat cards
 * - Orange accent colors
 */
export default function StatsSection() {
  const stats = [
    { value: '2M+', label: 'Transactions Processed' },
    { value: '500+', label: 'Active Protocols' },
    { value: '99.9%', label: 'Uptime Guarantee' },
    { value: '$10B+', label: 'Total Value Secured' },
  ];

  return (
    <section className="w-full py-24 px-6 relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-medium text-white tracking-tighter font-manrope mb-6 leading-[1.1]">
            Proven results, <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">trusted by protocols</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="group relative">
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              {/* Content */}
              <div className="relative p-8 rounded-lg border border-white/10 group-hover:border-orange-500/30 transition-all duration-300">
                <h3 className="text-6xl font-semibold text-white tracking-tighter font-geist mb-2 group-hover:text-orange-400 transition-colors duration-300">
                  {stat.value}
                </h3>
                <p className="text-sm text-zinc-400 font-sans">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
