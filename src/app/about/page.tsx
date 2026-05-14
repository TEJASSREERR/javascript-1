import PageHeader from "@/components/PageHeader";

const team = [
  { name: "Priya Sharma", role: "CEO & Founder", avatar: "PS", color: "bg-pink-500" },
  { name: "Arjun Mehta", role: "Lead Engineer", avatar: "AM", color: "bg-indigo-500" },
  { name: "Neha Verma", role: "Design Lead", avatar: "NV", color: "bg-emerald-500" },
  { name: "Kiran Das", role: "DevOps Lead", avatar: "KD", color: "bg-orange-500" },
];

export const metadata = {
  title: "About — NextApp TS",
  description: "Learn about our team and mission",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="We are a team of passionate developers building modern web applications."
        breadcrumb="Our Story"
      />

      {/* Mission */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            We believe that great software starts with great architecture. Our goal is to create
            clean, scalable, and maintainable Next.js applications that developers love working with.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            By combining TypeScript's type safety with Next.js App Router's power, we deliver
            experiences that are both developer-friendly and user-delightful.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🎯", title: "Focus", desc: "We focus on what matters — clean code, great UX, and real results." },
              { icon: "🤝", title: "Collaboration", desc: "We work closely with our clients to understand their unique needs." },
              { icon: "🌱", title: "Growth", desc: "We constantly learn, improve, and push the boundaries of what's possible." },
            ].map((v) => (
              <div key={v.title} className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet the Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className={`w-20 h-20 rounded-full ${member.color} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4`}>
                  {member.avatar}
                </div>
                <h4 className="font-semibold text-gray-800">{member.name}</h4>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
