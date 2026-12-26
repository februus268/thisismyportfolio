/** Decorative hat. Place it inside a positioned element and tilt it with CSS. */
export default function SantaHat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 36" aria-hidden="true" focusable="false">
      <path d="M7 27C9 13 17 4 27 4c9 0 14 6 16 15l-5 1c-2-4-4-6-6-6 3 4 5 8 6 13Z" fill="#d42f36" />
      <path d="M32 14c-3-2-6-2-9 0 5 2 8 7 9 13h6c-1-5-3-9-6-13Z" fill="#a81f2a" />
      <rect x="3" y="24" width="39" height="9" rx="4.5" fill="#fff" stroke="#c9d3df" />
      <circle cx="41.5" cy="21" r="4.5" fill="#fff" stroke="#c9d3df" />
    </svg>
  );
}
