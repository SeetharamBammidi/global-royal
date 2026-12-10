import Image from "next/image";
import { info } from "@/data/info";

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2">
      <Image src={info.about.image} alt={`About ${info.name}`} width={640} height={200} className="h-64 w-full rounded-2xl object-cover md:h-80" />
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Who We Are</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">About Us</h2>
        <p className="mt-4 text-slate-600">{info.about.paragraphs[0]}</p>
        <a href="/about" className="mt-6 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700">Learn More</a>
      </div>
    </section>
  );
}