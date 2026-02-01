import Container from "../ui/container";
import { SectionTitle } from "../ui/section-title";

const services = [
  {
    title: "Progetti su misura",
    description:
      "Progettiamo e sviluppiamo applicazioni web e gestionali personalizzate, costruite sulle reali esigenze del tuo business.",
    hasArrow: true,
    highlighted: true,
  },
  {
    title: "Team on-demand",
    description:
      "Rafforza il tuo team con sviluppatori e DevOps esperti, pronti a integrarsi rapidamente nei tuoi processi.",
  },
];

export default function Services() {
  return (
    <section id="servizi" className="scroll-mt-24 md:scroll-mt-32 py-12 md:py-24">
      <Container>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-8">
          <SectionTitle className="mb-2 md:mb-12">I nostri servizi</SectionTitle>
          <p className="text-xl text-gray-500 md:max-w-sm leading-relaxed">
            Questi servizi sono progettati per aiutare i clienti a costruire e
            far crescere il proprio brand attraverso strategie creative e
            soluzioni digitali innovative.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <article
              key={index}
              className={`rounded-2xl p-6 md:px-3 md:py-8 bg-[#F1F1F1] border-2 border-primary shadow-sm`}
            >
              <div className="flex items-start justify-between mb-6">
                <h3 className={`text-2xl pl-4 ${service.hasArrow ? "font-semibold" : "font-normal"}`}>{service.title}</h3>
                {service.hasArrow && (
                  <span className="text-primary" aria-hidden="true">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 17L17 7M17 7H7M17 7V17"
                      />
                    </svg>
                  </span>
                )}
              </div>
              <p className="text-xl text-gray-500 leading-relaxed bg-white p-4 rounded-2xl">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
