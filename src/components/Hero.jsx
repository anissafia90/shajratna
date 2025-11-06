function Hero() {
  return (
    <section className="bg-green-700 text-white text-center py-20">
      <h1 className="text-4xl font-bold mb-4">شجرتنا في حومتنا</h1>
      <p className="text-lg mb-6">
        إِغْرِس شَجَرَة الْيَوْم... تِقِي أَرْضَك غَدًا 🌿
      </p>
      <a
        href="#about"
        className="bg-white text-green-700 px-6 py-2 rounded-lg hover:bg-gray-100 transition"
      >
        اكتشف المزيد
      </a>
    </section>
  );
}

export default Hero;
