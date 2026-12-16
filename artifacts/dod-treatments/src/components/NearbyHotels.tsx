import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export const guidePath = '/clinics/ixtapa-zihuatanejo/where-to-stay';

export function OffSiteGuidance() {
  return (
    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
      Book directly with your hotel or host and visit us for scheduled treatments. If you stay off-site, treatment rates are slightly higher and the additional wellness devices for Residence guests aren’t included. Please confirm treatment dates and rates with our team before booking your accommodation.
    </p>
  );
}

export function NearbyHotels() {
  return (
    <section id="nearby-hotels" className="scroll-mt-32 px-4 py-12 md:py-16">
      <div className="mx-auto max-w-3xl rounded-3xl border border-primary/25 bg-card/30 p-6 text-center md:p-9">
        <h2 className="gold-gradient text-3xl font-bold">Staying Elsewhere in Ixtapa?</h2>
        <p className="mt-4">IXZI Plus Hotel &amp; Villas is the closest hotel to the retreat house.</p>
        <OffSiteGuidance />
        <Link href={guidePath} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          Explore All Hotels &amp; Rentals <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
