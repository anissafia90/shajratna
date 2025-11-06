import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Events from "./components/Events";
import Volunteer from "./components/Volunteer";
import Gallery from "./components/Gallery";
import Education from "./components/Education";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Notification from "./components/Notification";
function App() {
  return (
    <div className="bg-white text-gray-800">
      <ProgressBar />
      <ScrollToTopButton />
      <Notification />
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Volunteer />
      <Gallery />
      <Education />
      <MapSection />
      <Footer />
    </div>
  );
}
export default App;
