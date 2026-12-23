// Même dessin que public/logo.svg, avec un curseur qui clignote au survol
function Logo({ className }) {
  return (
    <svg
      viewBox="0 0 171 151"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`stroke-accent ${className}`}
    >
      <rect
        x="2.5"
        y="2.5"
        width="165.8"
        height="146"
        rx="22.6"
        strokeWidth="5"
        className="fill-neutral-800"
      />
      <path d="M35.8 37 56 57.1 35.8 77.3" strokeWidth="10" />
      <path
        d="M66 82.3h30.1"
        strokeWidth="10"
        className="motion-safe:group-hover:animate-blink motion-safe:group-focus-visible:animate-blink"
      />
    </svg>
  );
}

export default Logo;
