import PageBanner from "@/components/PageBanner";
import { info } from "@/data/info";
import { buildMetadata } from "@/data/seo";

export const metadata = buildMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" />

      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Getting in Touch Is Easy!</h2>
          <p className="mt-3 text-slate-600">
            Have a question? Please contact us using the details below.
          </p>
        </div>

        {/* BOTH ADDRESSES */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {info.addresses.map((a) => (
            <div key={a.label} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                {a.label}
              </h3>
              <p className="mt-3 text-lg text-slate-700">{a.text}</p>
            </div>
          ))}
        </div>

       
      </section>
    </>
  );
}