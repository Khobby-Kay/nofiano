function VisaMark() {
  return (
    <svg viewBox="0 0 52 32" className="h-7 w-[2.85rem]" aria-hidden>
      <rect width="52" height="32" rx="4" fill="#1A1F71" />
      <text
        x="26"
        y="21.5"
        textAnchor="middle"
        fill="#fff"
        fontSize="13"
        fontWeight="800"
        fontStyle="italic"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="1.2"
      >
        VISA
      </text>
    </svg>
  );
}

function MastercardMark() {
  return (
    <svg viewBox="0 0 52 32" className="h-7 w-[2.85rem]" aria-hidden>
      <rect width="52" height="32" rx="4" fill="#fff" stroke="#e8e8e8" />
      <circle cx="21.5" cy="16" r="7.4" fill="#EB001B" />
      <circle cx="30.5" cy="16" r="7.4" fill="#F79E1B" />
      <path
        fill="#FF5F00"
        d="M26 10.4a7.4 7.4 0 0 0 0 11.2 7.4 7.4 0 0 0 0-11.2Z"
      />
    </svg>
  );
}

function MomoMark() {
  return (
    <svg viewBox="0 0 52 32" className="h-7 w-[2.85rem]" aria-hidden>
      <rect width="52" height="32" rx="4" fill="#FFCC00" />
      <text
        x="26"
        y="20.5"
        textAnchor="middle"
        fill="#111"
        fontSize="11"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.4"
      >
        MoMo
      </text>
    </svg>
  );
}

function TelecelMark() {
  return (
    <svg viewBox="0 0 58 32" className="h-7 w-[3.2rem]" aria-hidden>
      <rect width="58" height="32" rx="4" fill="#E30613" />
      <text
        x="29"
        y="14.2"
        textAnchor="middle"
        fill="#fff"
        fontSize="7.5"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        Telecel
      </text>
      <text
        x="29"
        y="24"
        textAnchor="middle"
        fill="#fff"
        fontSize="8"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        Cash
      </text>
    </svg>
  );
}

function AtMoneyMark() {
  return (
    <svg viewBox="0 0 52 32" className="h-7 w-[2.85rem]" aria-hidden>
      <rect width="52" height="32" rx="4" fill="#ED1C24" />
      <text
        x="26"
        y="14.5"
        textAnchor="middle"
        fill="#fff"
        fontSize="10"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        AT
      </text>
      <text
        x="26"
        y="24.5"
        textAnchor="middle"
        fill="#fff"
        fontSize="7"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        Money
      </text>
    </svg>
  );
}

const methods = [
  { id: "momo", label: "MTN MoMo", Mark: MomoMark },
  { id: "telecel", label: "Telecel Cash", Mark: TelecelMark },
  { id: "at", label: "AT Money", Mark: AtMoneyMark },
  { id: "visa", label: "Visa", Mark: VisaMark },
  { id: "mastercard", label: "Mastercard", Mark: MastercardMark },
];

export function PaymentLogos({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-1.5 ${className}`} aria-label="Accepted payment methods">
      {methods.map(({ id, label, Mark }) => (
        <li key={id}>
          <span className="inline-flex h-8 items-center rounded-[5px] bg-white shadow-sm ring-1 ring-black/10">
            <Mark />
            <span className="sr-only">{label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
