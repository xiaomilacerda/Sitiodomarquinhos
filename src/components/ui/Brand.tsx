export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#inicio" onClick={onClick}>
      <svg aria-hidden viewBox="0 0 80 75">
        <g stroke="#ffcd38" strokeLinecap="round" strokeWidth="4.5">
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d="M40 6V13"
              transform={`rotate(${(i - 4) * 22.5} 40 39)`}
            />
          ))}
        </g>
        <path
          d="M19 40A21 21 0 1 1 60 43Q45 46 36 41Q28 37 19 40"
          fill="#ffcd38"
        />
        <path d="M2 51Q15 36 40 46T78 43Q68 63 39 53T2 51" fill="white" />
        <path d="M7 62Q20 50 40 58T72 57Q60 72 39 65T7 62" fill="#2dddef" />
      </svg>
      <span>
        <b>Sítio do</b> Marquinhos
      </span>
    </a>
  );
}
