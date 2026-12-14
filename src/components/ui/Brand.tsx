import Image from "next/image";

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="/#inicio" onClick={onClick}>
      <Image
        src="/images/file_00000000a2c8820ea2a5a891fa07867a.png"
        alt="Sítio do Marquinhos"
        width={1664}
        height={918}
        sizes="(max-width: 640px) 145px, 190px"
        style={{ width: "auto", height: "auto", maxHeight: "var(--brand-height, 66px)", maxWidth: "100%", objectFit: "contain", filter: "drop-shadow(0 2px 5px rgba(0,0,0,.25))" }}
      />
    </a>
  );
}
