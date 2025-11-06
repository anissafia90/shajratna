const events = [
  {
    title: "غراسة الأشجار في المدارس",
    description:
      "انضم إلينا في نشر الوعي البيئي بين الأطفال وتعليمهم أهمية الأشجار في حياتنا.",
    image: "/assets/plant1.jpg",
  },
  {
    title: "حملات نظافة وتجميل الأحياء",
    description:
      "شارك معنا في تنظيف حومتك وغرس شجرتك لتجميل الحي وتحسين جودة الحياة!",
    image: "/assets/plant2.jpg",
  },
  {
    title: "اليوم الوطني لغرس الأشجار",
    description:
      "احتفل معنا في أكبر حدث بيئي سنوي في تونس بمشاركة آلاف المتطوعين.",
    image: "/assets/plant3.jpg",
  },
];

const Events = () => {
  return (
    <section id="events" className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-10">
          فعاليات قادمة
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-56 object-cover w-full"
              />
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-3 text-green-700">
                  {event.title}
                </h3>
                <p className="text-gray-600 flex-grow">{event.description}</p>
                <button className="bg-green-600 text-white mt-4 py-2 rounded hover:bg-green-700">
                  سجل مشاركتك
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
