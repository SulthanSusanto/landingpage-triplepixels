export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-4">
      <p className="fw-bold text-white fs-4 mb-0">{title}</p>
      {subtitle && (
        <p
          className="fw-normal text-secondary fs-6 mb-0"
          dangerouslySetInnerHTML={{ __html: subtitle }}
        />
      )}
    </div>
  );
}
