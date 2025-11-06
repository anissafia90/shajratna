const About = () => {
  return (
    <section id="about" className="container mx-auto my-16 px-4 text-center">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-green-700 mb-3">
          عن عيد الشجرة
        </h2>
        <p className="text-gray-600 text-lg">
          يوم وطني تونسي يحتفل فيه الجميع بزرع الأشجار والمساهمة في الحفاظ على
          البيئة 🌍
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 text-right">
        <p className="text-gray-700 leading-relaxed text-lg">
          عيد الشجرة هو مناسبة وطنية تونسية تحتفل بها البلاد في ثاني يوم أحد من
          شهر نوفمبر من كل عام. تهدف هذه المناسبة إلى نشر الوعي البيئي وتشجيع
          المواطنين على المشاركة في غرس الأشجار والعناية بها.
        </p>
        <p className="text-gray-700 leading-relaxed text-lg">
          تعتبر هذه المبادرة جزءًا من الجهود الوطنية للحفاظ على البيئة ومكافحة
          التصحر، حيث تساهم الأشجار في تحسين جودة الهواء وحماية التربة وتوفير
          موائل للتنوع البيولوجي.
        </p>
      </div>
    </section>
  );
};

export default About;
