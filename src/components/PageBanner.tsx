import Link from "next/link";

export default function PageBanner({ title }: { title: string }) {
  return (
    <section className="relative bg-slate-900 text-white">
      <div className="absolute inset-0 bg-[url('/images/banner.jpg')] bg-cover bg-center opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center md:py-28">
        <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-slate-300">
          <Link href="/" className="hover:underline">Home</Link> / {title}
        </p>
      </div>
    </section>
  );
}