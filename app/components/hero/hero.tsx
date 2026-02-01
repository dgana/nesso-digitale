import Image from "next/image";
import { Typography } from "@/app/components/ui/typography";
import Container from "@/app/components/ui/container";
import ConsultationLink from "@/app/components/ui/consultation-link";

const brands = [
  { name: "Niscala", src: "/niscala.svg" },
  { name: "SAMTIV", src: "/samtiv.svg" },
  { name: "IEA", src: "/iea.svg" },
  { name: "SLAVA", src: "/slavica.svg" },
  { name: "UNICA", src: "/unica.svg" },
  { name: "BOKING", src: "/boking.svg" },
];

export default function Hero() {
  return (
    <section className="py-12 md:py-24">
      <Container>
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-8 md:gap-0 items-start">
          <div>
            <Typography
              variant="h1"
              weight="extrabold"
              size="85px"
              leading="1"
              tracking="0"
              transform="uppercase"
            >
              NESSO DIGITALE
            </Typography>
            <Typography
              variant="h1"
              as="p"
              weight="light"
              size="85px"
              leading="1"
              tracking="0"
              transform="uppercase"
            >
              LAB
            </Typography>

            <hr className="mt-10 mb-4 border-gray-200 w-full md:w-[calc(100%+18rem)] md:max-w-none" />

            <div className="mt-10">
              <ConsultationLink href="#contatti" className="text-md" />
            </div>

            <div className="mt-12">
              <Typography variant="body2" weight="bold" color="text-black" size="20px" className="mb-4">
                Brands that work with us
              </Typography>
              <div className="flex flex-wrap items-center gap-4 md:max-w-72">
                {brands.map((brand) => (
                  <div
                    key={brand.name}
                    className="h-8 w-auto"
                    aria-label={brand.name}
                    title={brand.name}
                  >
                    <Image
                      src={brand.src}
                      alt={brand.name}
                      width={120}
                      height={32}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center md:justify-end md:-ml-16">
            <div className="relative w-full max-w-xl">
              <Image
                src="/vector.svg"
                alt="vector"
                width={600}
                height={600}
                className="absolute -right-6 top-0 md:-top-44 w-[175%] h-auto opacity-20 brightness-0 contrast-125"
                priority
              />
              <Image
                src="/hero.svg"
                alt="3D metallic sphere representing digital innovation"
                width={500}
                height={500}
                className="relative z-10 w-[120%] md:w-[130%] h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}