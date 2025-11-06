import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";
import { useEffect } from "react";

// أيقونة مخصصة للشجرة 🌳
const treeIcon = new Icon({
  iconUrl: "/assets/tree-icon.png", // ضع أيقونة صغيرة (مثلاً في مجلد assets)
  iconSize: [35, 35],
});

const MapSection = () => {
  // نقاط عشوائية (تقدر تغيّرها ببيانات حقيقية من API أو JSON)
  const plantedTrees = [
    { id: 1, name: "حي النصر - تونس", coords: [36.845, 10.206] },
    { id: 2, name: "سوسة", coords: [35.825, 10.64] },
    { id: 3, name: "صفاقس", coords: [34.74, 10.76] },
    { id: 4, name: "قفصة", coords: [34.42, 8.78] },
  ];

  useEffect(() => {
    // تأكد أن الخريطة تتناسب مع الصفحة RTL
    document.querySelector(".leaflet-container")?.setAttribute("dir", "ltr");
  }, []);

  return (
    <section id="map" className="py-16 bg-gray-50 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          خريطة الأشجار المزروعة في تونس 🇹🇳
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          اكتشف الأحياء التي شاركت في مبادرة "شجرتنا في حومتنا" وشاهد جهود
          المجتمع التونسي 🌿
        </p>

        <div className="rounded-2xl overflow-hidden shadow-lg">
          <MapContainer
            center={[34.0, 9.5]}
            zoom={6.2}
            scrollWheelZoom={false}
            style={{ height: "450px", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {plantedTrees.map((tree) => (
              <Marker key={tree.id} position={tree.coords} icon={treeIcon}>
                <Popup>{tree.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
