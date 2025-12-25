/**
 * Features Section Component
 * Design: Showcase key features with icons and descriptions
 * - Grid layout with feature cards
 * - Icon integration with hover effects
 * - Responsive design
 */
export default function FeaturesSection() {
  const features = [
    {
      title: 'Automation',
      description: 'Automate your protocol operations with intelligent workflows and reduce manual overhead.',
      icon: '⚙️',
    },
    {
      title: 'Identity',
      description: 'Secure identity management for your blockchain ecosystem with decentralized verification.',
      icon: '🔐',
    },
    {
      title: 'Scalability',
      description: 'Scale your protocol to millions of transactions per second without compromising security.',
      icon: '📈',
    },
    {
      title: 'Interoperability',
      description: 'Connect seamlessly with other blockchains and protocols in the Web3 ecosystem.',
      icon: '🔗',
    },
  ];

  return (
    <section className="w-full py-24 px-6 relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-white tracking-tighter font-manrope mb-6 leading-[1.1]">
            Powerful Features for <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Web3</span>
          </h2>
          <p className="text-lg text-zinc-400 font-sans leading-relaxed max-w-2xl mx-auto">
            Everything you need to build, deploy, and scale your blockchain infrastructure.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative p-6 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white tracking-tight font-manrope mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-zinc-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-lg border border-orange-500/0 group-hover:border-orange-500/30 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
