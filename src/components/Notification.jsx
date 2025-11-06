import { useEffect, useState } from "react";

const Notification = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessage("🌿 شارك في حملة غرس الأشجار في حومتك!");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!message) return null;

  return (
    <div className="fixed top-20 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-lg animate-bounce">
      {message}
    </div>
  );
};

export default Notification;
