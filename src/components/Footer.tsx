import Link from "next/link";
import { info } from "@/data/info";
import CurrentYear from "@/components/CurrentYear";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    // <footer className="bg-slate-950 text-slate-300">
    <footer className="bg-gray-400 text-gray-250">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4">
        <div>
           <Logo variant="dark" />
          <p className="mt-3 text-sm ">At Global Royal Space Metal, we bridge the gap between raw metallurgical strength and cutting edge industrial innovation. As a trusted global partner, we specialize in sourcing, processing, and supplying grade metals engineered to withstand extreme temperatures, high pressure, and corrosive environments.</p>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-black">Service</h3>
          <ul className="space-y-2 text-sm">
            {info.serviceDetails.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-black">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
             <li><Link href="/contact">Contact</Link></li>
            {/* <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms Of Service</Link></li> */}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-black">Contact Info</h3>
          {/* <address className="space-y-2 text-sm text-blue-1000 not-italic">
            <p>{info.address}</p>
            <p><a href={`tel:${info.phone}`}>{info.phone}</a></p>
            <p><a href={`mailto:${info.email}`}>{info.email}</a></p>
          </address> */}

          <address className="space-y-4 text-sm not-italic">
          {info.addresses.map((a) => (
            <div key={a.label}>
              <p className="font-semibold text-sm">{a.label}</p>
              <p>{a.text}</p>
            </div>
          ))}
          {/* <p><a href={`tel:${info.phone}`} className="hover:text-white">{info.phone}</a></p>
          <p><a href={`mailto:${info.email}`} className="hover:text-white">{info.email}</a></p> */}
        </address>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm">
  © <CurrentYear /> {info.name} | All Rights Reserved
</p>
    </footer>
  );
}