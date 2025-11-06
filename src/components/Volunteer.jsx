import { useState } from "react";

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("شكراً لتسجيلك! 🌿");
    setFormData({ name: "", email: "", phone: "", city: "" });
  };

  return (
    <section id="volunteer" className="py-16 bg-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          كن جزءًا من التغيير 🌱
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          ساهم في حماية بيئتك عبر التطوع أو دعم حملات غرس الأشجار في أنحاء تونس.
        </p>

        <div className="max-w-lg mx-auto bg-gray-50 p-6 shadow rounded">
          <form onSubmit={handleSubmit}>
            {["name", "email", "phone", "city"].map((field, i) => (
              <div className="mb-4 text-right" key={i}>
                <label className="block mb-2 text-gray-700">
                  {field === "name"
                    ? "الاسم الكامل"
                    : field === "email"
                    ? "البريد الإلكتروني"
                    : field === "phone"
                    ? "رقم الهاتف"
                    : "المدينة / الحي"}
                </label>
                <input
                  id={field}
                  value={formData[field]}
                  onChange={handleChange}
                  type={
                    field === "email"
                      ? "email"
                      : field === "phone"
                      ? "tel"
                      : "text"
                  }
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                  required={field !== "phone"}
                />
              </div>
            ))}

            <button
              type="submit"
              className="bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 w-full"
            >
              أرغب في التطوع 🌿
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;
