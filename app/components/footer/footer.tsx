import Link from "next/link";
import Image from "next/image";
import Container from "../ui/container";
import ConsultationLink from "../ui/consultation-link";

const footerLinks = {
  home: [
    { label: "Home", href: "#" },
    { label: "Metodo dilavaro", href: "#metodo" },
    { label: "Servizi", href: "#servizi" },    
    { label: "Chi siamo", href: "#chi-siamo" },
    { label: "Settori", href: "#progetti" },
  ],
};

const socialLinks = [
  { label: "Google", href: "https://google.com", icon: "google" },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
];

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="rounded-[28px] border border-primary p-4 md:p-6 mb-12">
          <div className="relative overflow-hidden rounded-[22px] bg-[#F6F6F6] px-6 py-14 md:px-10 md:py-16">
            <div
              className="absolute inset-y-0 right-0 hidden md:block w-[55%] opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0.04)), linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 80px 80px, 80px 80px",
                backgroundPosition: "0 0, 0 0, 0 0",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <p className="text-sm text-gray-600 mb-3">
                Attualmente disponibili per nuovi progetti
              </p>
              <h2 className="text-3xl md:text-[42px] font-normal text-primary mb-4">
                Interessato a collaborare con noi?
              </h2>
              <p className="text-sm font-light md:text-base text-gray-500 max-w-xl mx-auto mb-8">
                Aiutiamo aziende e team a progettare e sviluppare soluzioni
                digitali efficaci. Raccontaci il tuo progetto e scopriamo
                insieme come possiamo trasformare le tue idee in risultati
                concreti.
              </p>

              <ConsultationLink
                href="mailto:info@nessodigitale.com"
                className="bg-white text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-12 border-t border-gray-200 my-12 pt-12 md:px-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.svg"
                alt="Nesso Digitale"
                width={150}
                height={45}
                />
            </Link>
            <div className="mb-6">
              <p className="text-md text-gray-500">
                Costruiamo soluzioni digitali che semplificano 
              </p>
              <p className="text-md text-gray-500">
                il lavoro, un progetto alla volta.
              </p>
            </div>
            <div className="flex gap-6 mt-4">
              {socialLinks.map((social) => {
                const iconSizes: Record<string, number> = {
                  google: 20,
                  twitter: 16,
                  instagram: 16,
                  facebook: 8,
                };

                const size = iconSizes[social.icon] ?? 20;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Image
                      src={`/${social.icon}.svg`}
                      alt={social.label}
                      width={size}
                      height={size}
                      className="grayscale brightness-0 opacity-40"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:pt-1">
            <h3 className="font-semibold mb-4">Menus</h3>
            <ul className="grid grid-cols-2 gap-x-0 gap-y-2">
              {footerLinks.home.slice(0, 6).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-md text-gray-600 hover:text-primary transition-colors underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:pt-1">
            <h3 className="font-semibold mb-4">Contatti</h3>
            <address className="not-italic text-md text-gray-600 space-y-2">
              <a
                href="mailto:Support@mail.com"
                className="hover:text-primary text-md transition-colors underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
              >
                Support@mail.com
              </a>
              <p className="pt-3 text-md">Modulo LTD, Golden Plaza, 7 Nile</p>
              <p className="text-md">Street, Cairo EG2R 6DA</p>
            </address>
          </div>
        </div>
      </Container>
    </footer>
  );
}
