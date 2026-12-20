import Image from "next/image";
import Link from "next/link";

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" href="/#inicio" onClick={onClick}>
      <Image
        src="/file_00000000c81c820e99d8f509331ab1d7.png"
        alt="Sítio do Marquinhos — Parque Aquático"
        width={1248}
        height={1248}
        sizes="(max-width: 640px) 76px, 120px"
        style={{
          width: "auto",
          height: "auto",
          maxHeight: "var(--brand-height, 66px)",
          maxWidth: "100%",
          objectFit: "contain",
          filter: "drop-shadow(0 2px 5px rgba(0,0,0,.25))",
        }}
      />
    </Link>
  );
}
