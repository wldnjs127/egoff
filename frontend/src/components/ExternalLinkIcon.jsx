const icons = {
  instagram: "M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2zm0 2v1H3v8h1v1h8v-1h1V4h-1V3zm2 2h4v1h1v4h-1v1H6v-1H5V6h1zm1 2v2h2V7zm4-3h1v1h-1z",
  x: "M1 1h4l4 5 4-5h2l-5 6 5 8h-4l-4-6-5 6H0l6-7zm3 2 8 10h1L5 3z",
  store: "M3 1h10l2 5v3h-1v6H2V9H1V6zm1 2L3 6h10l-1-3zM4 9v4h3v-3h4v3h1V9z",
};

export default function ExternalLinkIcon({ type, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d={icons[type]} />
    </svg>
  );
}
