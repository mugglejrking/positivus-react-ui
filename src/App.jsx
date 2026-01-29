import "./App.css";
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"

import ServiceCard from "./Components/seviceCard"
import ServiceTextPart from "./Components/Sevices"
import ProcessItem from "./Components/workingProcess"
import Testimonials from "./Components/Testimonals"
import Footer from "./Components/footer"



function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServiceTextPart/>
      <ServiceCard/>
      <ProcessItem/>
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;


