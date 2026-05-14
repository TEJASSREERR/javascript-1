interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

export default function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {breadcrumb && (
          <p className="text-indigo-200 text-sm mb-3 uppercase tracking-widest">{breadcrumb}</p>
        )}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
