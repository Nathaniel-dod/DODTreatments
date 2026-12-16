import { Link } from 'wouter';
import { ArrowRight, ExternalLink, ImageIcon, Phone } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Dod5StarNav } from '@/components/Dod5StarNav';
import { OffSiteGuidance } from '@/components/NearbyHotels';
import { Button } from '@/components/ui/button';
import { hotels, rentals, type Stay } from '@/data/ixtapaStays';

const inquire = '/clinics/ixtapa-zihuatanejo/inquire';
const action = 'inline-flex items-center gap-2 py-3 text-sm font-semibold text-primary underline-offset-4 hover:underline';

function StayGroup({ title, stays, id }: { title: string; stays: Stay[]; id: string }) {
  return (
    <section id={id} className="mt-12 scroll-mt-32">
      <h2 className="mb-6 text-3xl font-bold md:text-4xl">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {stays.map(stay => (
          <article key={stay.name} className={`flex flex-col rounded-2xl border bg-card/40 px-5 pt-5 pb-2 md:px-6 ${stay.closest ? 'border-primary/60' : 'border-white/15'}`}>
            <h3 className="text-xl font-bold">{stay.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{stay.area}</p>
            {stay.closest && <p className="mt-2 text-sm font-medium text-primary">Closest hotel to the retreat house</p>}
            <div className="mt-auto pt-4">
              <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-white/10">
                {stay.website ? (
                  <a href={stay.website} target="_blank" rel="noopener noreferrer" className={action}>
                    Visit hotel website <ExternalLink size={15} aria-hidden="true" />
                  </a>
                ) : stay.phone ? (
                  <a className={action} href={`tel:${stay.phone.replaceAll(' ', '')}`}>
                    <Phone size={15} aria-hidden="true" />{stay.host && `${stay.host}: `}{stay.phone}
                  </a>
                ) : <Link href={inquire} className={action}>Ask our team for host details <ArrowRight size={15} aria-hidden="true" /></Link>}
                <a href={stay.photo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 text-sm hover:underline" aria-label={`View photo of ${stay.name} in a new tab`}>
                  <ImageIcon size={16} aria-hidden="true" /> Photo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Dod5StarStays() {
  return (
    <>
      <Seo title="Where to Stay in Ixtapa, Mexico | DOD5Star" description="Explore the DOD5Star Residence, hotels, villas and private rentals in Ixtapa, Mexico, and plan your treatment visits." path="/clinics/ixtapa-zihuatanejo/where-to-stay" />
      <Dod5StarNav />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <header className="mb-9 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">DOD5Star · México</p>
          <h1 className="gold-gradient gold-glow text-4xl font-bold md:text-6xl">Where to Stay in Ixtapa</h1>
        </header>
        <section className="grid overflow-hidden rounded-3xl border border-primary/30 bg-card/50 md:grid-cols-2">
          <img src={`${import.meta.env.BASE_URL}images/residence/pool-updated.webp`} alt="The pool at the DOD5Star Residence" className="aspect-video h-full w-full object-cover" />
          <div className="my-auto p-6 md:p-9">
            <h2 className="gold-gradient text-3xl font-bold">Stay at the DOD5Star Residence</h2>
            <p className="my-4 leading-relaxed text-muted-foreground">Choose from three private rooms, walk to your appointments on site and enjoy the pool and wellness devices between sessions. Practitioner treatments are priced separately.</p>
            <Button asChild><Link href="/clinics/ixtapa-zihuatanejo/residence">Explore the Residence <ArrowRight size={16} /></Link></Button>
          </div>
        </section>
        <aside className="mt-9 border-l-2 border-primary/60 pl-5">
          <h2 className="text-xl font-bold">Prefer a hotel or private rental?</h2>
          <OffSiteGuidance />
          <p className="mt-2 text-sm text-muted-foreground">Check current rates, availability and cancellation terms with the property.</p>
          <div className="mt-2 flex flex-wrap gap-x-6">
            <a href="#hotels" className={action}>Hotels &amp; Resorts</a>
            <a href="#rentals" className={action}>Homes, Villas &amp; Apartments</a>
          </div>
        </aside>
        <StayGroup id="hotels" title="Hotels & Resorts" stays={hotels} />
        <StayGroup id="rentals" title="Homes, Villas & Apartments" stays={rentals} />
        <div className="mt-12 text-center">
          <p className="mb-4 text-lg">Ready to arrange your treatment dates?</p>
          <Button asChild size="lg"><Link href={inquire}>Plan Your Stay <ArrowRight size={18} /></Link></Button>
        </div>
      </div>
    </>
  );
}
