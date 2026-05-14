import PageHeader from "@/components/PageHeader";
import Link from "next/link";

export const metadata = {
  title: "Services — NextApp TS",
  description: "Explore our range of development services",
};

const services = [
  {
    icon: "🌐",
    title: "Web Development",
    price: "$2,499",
    description: "Full-stack Next.js applications with TypeScript, database integration, and deployment.",
    features: ["Custom Design", "TypeScript Codebase", "API Integration", "SEO Optimization"],
  },
  {
    icon: "📱",
    title: "Mobile App",
    price: "$3,999",
    description: "React Native apps that share components with your Next.js web application.",
    features: ["iOS & Android", "Shared Codebase", "Push Notifications", "Offline Support"],
    highlight: true,
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    price: "$1,499",
    description: "CI/CD pipelines, Vercel/AWS deployment, monitoring and performance tuning.",
    features: ["Auto Deployments", "Performance Monitoring", "CDN Setup", "Security Audits"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="From design to deployment — we build everything you need."
        breadcrumb="What We Offer"
      />

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className={`rounded-2xl p-8 border-2 ${
                  service.highlight
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-xl scale-105"
                    : "border-gray-100 bg-gray-50"
                }`}
              >
                {service.highlight && (
                  <span className="inline-block bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className={`text-xl font-bold mb-2 ${service.highlight ? "text-white" : "text-gray-900"}`}>
                  {service.title}
                </h3>
                <p className={`text-3xl font-extrabold mb-4 ${service.highlight ? "text-yellow-300" : "text-indigo-600"}`}>
                  {service.price}
                </p>
                <p className={`text-sm mb-6 ${service.highlight ? "text-indigo-100" : "text-gray-500"}`}>
                  {service.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${service.highlight ? "text-indigo-100" : "text-gray-600"}`}>
                      <span className="text-green-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-3 rounded-xl font-semibold transition ${
                    service.highlight
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
