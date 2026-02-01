import Image from "next/image";
import { Typography } from "../ui/typography";
import Container from "../ui/container";
import { SectionTitle } from "../ui/section-title";

const steps = [
  {
    number: "01",
    title: "ArchiTech Digital Design —",
    description:
      "Crafted ArchiTech Application. Includes 80+ layouts and style guides.",
  },
  {
    number: "02",
    title: "ArchiTech Digital Design —",
    description:
      "Crafted ArchiTech Application. Includes 80+ layouts and style guides.",
  },
  {
    number: "03",
    title: "ArchiTech Digital Design —",
    description:
      "Crafted ArchiTech Application. Includes 80+ layouts and style guides.",
  },
];

export default function Steps() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8 mb-12">
          <SectionTitle className="mb-0">
            La trasformazione digitale, passo dopo passo
          </SectionTitle>
          <Typography
            variant="body2"
            className="max-w-md text-gray-500"
            size="16px"
          >
            Esempi pratici di automazione che semplificano le attività operative
            e migliorano le performance aziendali.
          </Typography>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-11">
          {steps.map((step, index) => (
            <article key={index} className="rounded-2xl overflow-hidden">
              <div className="relative aspect-video bg-gray-100">
                <Image
                  src="/steps.svg"
                  alt={`Step ${step.number}`}
                  width={450}
                  height={300}
                  className="md:block object-contain"
                />
              </div>
              <div className="py-6">
                <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                <Typography
                  variant="caption"
                  weight="normal"
                  size="20px"
                  color="text-gray-500"
                >
                  {step.description}
                </Typography>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
