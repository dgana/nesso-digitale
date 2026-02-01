import Link from "next/link";
import { Typography } from "../ui/typography";
import Container from "../ui/container";

export default function CTA() {
  return (
    <section id="contatti" className="py-16 md:py-24">
      <Container>
        <div className="bg-primary rounded-3xl px-8 py-16 md:px-16 md:py-20 text-center text-white">
          <p className="text-sm mb-4 opacity-80">
            Hai un progetto in mente? Parliamone.
          </p>
          <Typography variant="h2" className="text-white mb-8" size="42px">
            Interessato a collaborare con noi?
          </Typography>
          <Link
            href="mailto:info@nessodigitale.com"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
          >
            Prenota una Call Gratuita
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
