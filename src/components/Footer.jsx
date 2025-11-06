const Footer = () => {
  return (
    <footer className="bg-green-700 text-white text-center py-6">
      <p>
        🌿 شجرتنا في حومتنا © 2025 | بإشراف تينيبلاس{" "}
        <img
          src="/assets/logo.png"
          alt="logo"
          className="inline h-8 ml-2 rounded-full"
        />
      </p>
      <p className="mt-2">
        تواصل معنا:{" "}
        <a
          href="https://sites.google.com/view/ausbildungfuertunesier/startseite"
          className="text-yellow-300 hover:underline"
          target="_blank"
        >
          Tunibless
        </a>
      </p>
    </footer>
  );
};

export default Footer;
