import Image from "next/image";
import Container from "../ui/container";
import { SectionTitle } from "../ui/section-title";

function ProcessFeature({ title, description }: { title: string; description: string }) {
  return (
    <article className="flex flex-col justify-center">
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-md text-gray-500 leading-relaxed">{description}</p>
    </article>
  );
}

const leftFeatures = [
  {
    title: "Integrazione sito web e CRM",
    description:
      "Sincronizzazione automatica dei lead e tempi di risposta ridotti da ore a pochi minuti.",
  },
  {
    title: "Automazione dei report di vendita mensili",
    description:
      "Tempo di reporting ridotto del 70%, con un risparmio di circa 40 ore uomo al mese.",
  },
];

const rightFeature = {
  title: "Gestionale leggero su misura",
  description:
    "Processi centralizzati e attività amministrative quotidiane ridotte del 50%.",
};

export default function Process() {
  return (
    <section id="metodo" className="scroll-mt-24 md:scroll-mt-32 py-16 md:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-16">
          <SectionTitle className="mb-2 md:mb-12">La trasformazione digitale in azione</SectionTitle>
          <p className="text-md text-gray-500 max-w-md leading-relaxed">
            Dai processi manuali a quelli automatizzati: esempi concreti di come aiutiamo i nostri clienti a semplificare il lavoro quotidiano, ridurre gli errori e ottenere risultati misurabili.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <div className="space-y-8 md:flex md:flex-col md:justify-center">
            {leftFeatures.map((feature, index) => (
              <ProcessFeature
                key={index}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

          <div className="relative flex justify-center">
            <Image
              src="/process.svg"
              alt="Team collaboration"
              width={500}
              height={550}
            />
          </div>

          <div className="md:flex md:flex-col md:justify-center">
            <ProcessFeature
              title={rightFeature.title}
              description={rightFeature.description}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
