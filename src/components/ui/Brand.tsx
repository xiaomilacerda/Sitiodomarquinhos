import Image from "next/image";
import Link from "next/link";

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" href="/#inicio" onClick={onClick}>
      <Image
        src="/logo-sitio-marquinhos.webp"
        alt="Sítio do Marquinhos — Parque Aquático"
        width={256}
        height={256}
        sizes="(max-width: 640px) 112px, 128px"
        className="brand-image"
      />
    </Link>
  );
}
