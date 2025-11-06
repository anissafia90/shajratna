const Education = () => {
  const cards = [
    {
      emoji: "🍃",
      title: "تنقية الهواء",
      text: "تعمل الأشجار على امتصاص ثاني أكسيد الكربون وإطلاق الأوكسجين النقي.",
    },
    {
      emoji: "💧",
      title: "حماية المياه والتربة",
      text: "تمنع جذور الأشجار انجراف التربة وتحافظ على توازن الرطوبة في الطبيعة.",
    },
    {
      emoji: "🌞",
      title: "تنظيم المناخ",
      text: "تساعد الأشجار في تلطيف درجات الحرارة وتقليل آثار الاحتباس الحراري.",
    },
  ];

  return (
    <section id="education" className="py-16 bg-gray-50 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          🌳 أهمية عيد الشجرة
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          عيد الشجرة هو مناسبة وطنية تهدف إلى نشر الوعي البيئي وتشجيع المواطنين
          على غرس الأشجار وصون الغطاء النباتي.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {cards.map((c, i) => (
            <div key={i} className="bg-white p-6 shadow rounded">
              <div className="text-4xl mb-3">{c.emoji}</div>
              <h3 className="text-green-700 font-bold mb-2">{c.title}</h3>
              <p className="text-gray-600">{c.text}</p>
            </div>
          ))}
        </div>
        <div className="aspect-video mx-auto max-w-3xl rounded-lg overflow-hidden shadow">
          <iframe
            src="https://www.youtube.com/embed/Ms0myO4AKXc"
            title="فيديو عن أهمية الشجرة"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Education;
