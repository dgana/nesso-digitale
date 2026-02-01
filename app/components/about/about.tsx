import Image from "next/image";
import { SectionTitle } from "../ui/section-title";
import Container from "../ui/container";

const features = [
  {
    title: "Due servizi, un solo partner",
    description:
      "Sviluppiamo software su misura e forniamo sviluppatori e DevOps on-demand per rafforzare il tuo team.",
    highlighted: true,
  },
  {
    title: "Qualità da software house, flessibilità globale",
    description:
      "Un approccio ibrido che unisce standard da software house e una rete internazionale di talenti.",
  },
  {
    title: "Focus totale sul tuo business",
    description:
      "Un referente locale e un team globale lavorano insieme per trasformare le esigenze in soluzioni.",
  },
];

export default function About() {
  return (
    <section id="chi-siamo" className="scroll-mt-24 md:scroll-mt-32 bg-[#F6F6F6] py-12 relative z-10">
      <Container>
        <SectionTitle className="mb-12">Nesso Digitale</SectionTitle>
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <div className="relative">
            <Image
              src="/about.svg"
              alt="Team Nesso Digitale"
              width={600}
              height={450}
              className="w-full h-auto grayscale"
            />
          </div>

          <div className="space-y-8">
            {features.map((feature, index) => (
              <article key={index}>
                <h3
                  className={`text-lg md:text-xl mb-2 ${
                    feature.highlighted ? "text-primary font-semibold" : "text-black font-medium"
                  }`}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
