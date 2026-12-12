import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { site } from "@/config/site";
import { type ContactIntent, whatsappLink } from "@/lib/contact";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  intent: ContactIntent;
  source: string;
  children: ReactNode;
  fallback?: ReactNode;
};

export default function Contact({
  intent,
  source,
  children,
  fallback,
  ...props
}: Props) {
  const url = whatsappLink(intent);
  return (
    <a
      {...props}
      href={url ?? site.instagram}
      target="_blank"
      rel="noopener noreferrer"
      data-whatsapp-source={url ? source : undefined}
      data-contact-intent={url ? intent : undefined}
    >
      {url ? children : (fallback ?? "Falar pelo Instagram")}
    </a>
  );
}
