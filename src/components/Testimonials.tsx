const testimonials = [
  {
    name: "Aisha Patel",
    role: "Frontend Developer",
    avatar: "AP",
    color: "bg-pink-500",
    text: "This project structure is exactly what I needed. TypeScript + App Router made our codebase so clean and maintainable.",
  },
  {
    name: "Ravi Kumar",
    role: "Full Stack Engineer",
    avatar: "RK",
    color: "bg-indigo-500",
    text: "The component architecture here is top-notch. Reusable, well-typed, and easy to extend. Saved us weeks of setup.",
  },
  {
    name: "Sara Chen",
    role: "Product Manager",
    avatar: "SC",
    color: "bg-emerald-500",
    text: "Even non-developers on our team can navigate this codebase. The folder structure inside src/ is incredibly logical.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-indigo-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Developers Say</h2>
          <p className="text-gray-500 text-lg">Real feedback from real teams using this stack.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
