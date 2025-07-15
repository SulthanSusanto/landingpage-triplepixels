export default function SectionWrapper({
  children,
  className = "",
  style = {},
}) {
  return (
    <div
      className={`bg-black full-wrapper min-h-screen ${className}`}
      style={{ width: "830px", margin: "0 auto", ...style }}
    >
      {children}
    </div>
  );
}
