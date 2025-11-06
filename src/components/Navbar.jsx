function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-green-600 text-white shadow">
      <div className="container flex justify-between items-center px-4 py-3">
        <a href="#" className="flex items-center gap-2 font-bold text-xl">
          <img
            src="/assets/logo.png"
            alt="شعار الحملة"
            className="h-10 w-10 rounded-full"
          />
          شجرتنا في حومتنا
        </a>
        <ul className="hidden md:flex gap-6">
          <li>
            <a href="#about" className="hover:text-green-200">
              عن الحملة
            </a>
          </li>
          <li>
            <a href="#events" className="hover:text-green-200">
              الفعاليات
            </a>
          </li>
          <li>
            <a href="#volunteer" className="hover:text-green-200">
              التطوع
            </a>
          </li>
          <li>
            <a href="#gallery" className="hover:text-green-200">
              صور المتطوعين
            </a>
          </li>
          <li>
            <a href="#education" className="hover:text-green-200">
              أهمية العيد
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
