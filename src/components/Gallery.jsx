const Gallery = () => {
  const images = [
    "/assets/volunteer1.jpg",
    "/assets/volunteer2.jpg",
    "/assets/volunteer3.jpg",
  ];
  return (
    <section id="gallery" className="py-16 bg-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          🤝 صور المتطوعين
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          شباب تونسيون يساهمون في غرس الأمل والخضرة في أحيائهم ❤️
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`متطوع ${i + 1}`}
              className="rounded-lg shadow"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
