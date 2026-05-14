import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 px-6 bg-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-indigo-100 text-lg mb-8">
            Join thousands of developers building with Next.js, TypeScript, and our components.
          </p>
          <a
            href="/contact"
            className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold text-lg hover:bg-indigo-50 transition inline-block"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </>
  );
}
