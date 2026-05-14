import Link from "next/link";

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function Hero({
  title = "Build Faster with Next.js",
  subtitle = "A modern TypeScript-powered Next.js application with clean components, routing, and beautiful design.",
  ctaText = "Explore Services",
  ctaHref = "/services",
}: HeroProps) {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1 rounded-full mb-6">
          ✦ TypeScript + App Router + src/
        </span>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          {title.split(" ").map((word, i) =>
            i === 1 ? (
              <span key={i} className="text-indigo-600"> {word} </span>
            ) : (
              <span key={i}>{word} </span>
            )
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          {subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={ctaHref}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition shadow-lg"
          >
            {ctaText}
          </Link>
          <Link
            href="/about"
            className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-xl font-semibold text-lg hover:bg-indigo-50 transition"
          >
            Learn More
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto">
          {[
            { value: "10K+", label: "Users" },
            { value: "99%", label: "Uptime" },
            { value: "4.9★", label: "Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-indigo-700">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
