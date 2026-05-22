export default function ScalesLogo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Scales of Justice">
      <circle cx="22" cy="22" r="21" stroke="#C9A84C" strokeWidth="0.8" />
      <line x1="22" y1="9"  x2="22" y2="35" stroke="#C9A84C" strokeWidth="1.2" />
      <line x1="12" y1="14" x2="32" y2="14" stroke="#C9A84C" strokeWidth="1.2" />
      <path d="M12 14 L8 21 L16 21 Z"  fill="none" stroke="#C9A84C" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M32 14 L28 21 L36 21 Z" fill="none" stroke="#C9A84C" strokeWidth="0.9" strokeLinejoin="round" />
      <rect x="19" y="33" width="6" height="2" fill="#C9A84C" rx="1" />
      <line x1="22" y1="9" x2="22" y2="11" stroke="#C9A84C" strokeWidth="2" />
    </svg>
  );
}
