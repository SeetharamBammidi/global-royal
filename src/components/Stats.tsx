import { info } from "@/data/info";

export default function Stats() {
  return (
    <section className="relative bg-slate-900 py-20 text-white">
      <div className="absolute inset-0 bg-[url('/images/stats.jpg')] bg-cover bg-center opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {info.stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold md:text-5xl">{s.value}{s.suffix}</p>
              <p className="mt-2 text-slate-300">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Building Global Excellence Through Metal & Innovation</h2>
          <p className="mt-4 text-slate-200">Delivering advanced metal solutions, international trading services, and specialized industrial support with a commitment to quality, safety, and sustainable growth.</p>
          <a href="/contact" className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700">Get Started Today</a>
        </div>
      </div>
    </section>
  );
}