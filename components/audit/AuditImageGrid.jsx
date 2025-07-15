export default function ImageGrid({ images = [], maxHeight = "500px" }) {
  return (
    <div className="row g-4">
      {images.map((src, index) => (
        <div key={index} className="col-12 col-sm-6 col-md-4">
          <img
            src={src}
            alt={`Gallery ${index}`}
            className="img-fluid rounded"
            style={{ maxHeight, objectFit: "cover" }}
          />
        </div>
      ))}
    </div>
  );
}
