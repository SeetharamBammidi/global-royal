import Image from "next/image";
import PageBanner from "@/components/PageBanner";
import Stats from "@/components/Stats";
import { info } from "@/data/info";
import { buildMetadata } from "@/data/seo";

export const metadata = buildMetadata("about");

export default function AboutPage() {
  const a = info.about;
  return (
    <>
      <PageBanner title="About Us" />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2">
        <Image src={a.image} alt={`About ${info.name}`} width={640} height={480} className="h-64 w-full rounded-2xl object-cover md:h-80" />
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">{a.heading}</h2>
          <div className="mt-5 space-y-4 text-slate-600">
            {a.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-blue-600">Mission</h3>
            <p className="mt-3 text-slate-600">{a.mission}</p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-blue-600">Vision</h3>
            <p className="mt-3 text-slate-600">{a.vision}</p>
          </div>
        </div>
      </section>
      <Stats />
    </>
  );
}