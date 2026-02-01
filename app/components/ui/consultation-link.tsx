import Link from "next/link";
import { type ComponentPropsWithoutRef, type ReactNode } from "react";

type ConsultationLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children"> & {
  href: string;
  className?: string;
  children?: ReactNode;
};

export default function ConsultationLink({
  href,
  className = "",
  children = "Prenota una Consulenza",
  ...props
}: ConsultationLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex font-semibold items-center gap-3 border border-primary text-black px-5 py-2 rounded-full hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${className}`}
      {...props}
    >
      {children}
      <span className="w-5 h-5 flex items-center justify-center text-primary" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1 13L13 1M13 1H1M13 1V13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
