interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Built on Next.js App Router with server components for blazing performance.",
  },
  {
    icon: "🔒",
    title: "Type Safe",
    description: "Full TypeScript support across every component, prop, and API route.",
  },
  {
    icon: "🎨",
    title: "Beautiful UI",
    description: "Tailwind CSS with responsive design that works perfectly on all devices.",
  },
  {
    icon: "📦",
    title: "Modular",
    description: "Reusable components organized under src/ for clean code architecture.",
  },
  {
    icon: "🚀",
    title: "Deploy Ready",
    description: "Optimized for Vercel, AWS, and any modern hosting platform out of the box.",
  },
  {
    icon: "🔍",
    title: "SEO Optimized",
    description: "Built-in metadata API and OpenGraph support for better search visibility.",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            We combine the latest technologies to deliver an exceptional developer and user experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-50 rounded-2xl p-7 hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-gray-100"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
