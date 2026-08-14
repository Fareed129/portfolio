import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
  ValueCards,
  Capabilities,
  Education,
  Languages,
  Strengths,
  ResumeCTA,
} from "./components";
import Footer from "./components/footer";

// App
const App = () => {
  const [hide, setHide] = useState(false); // Make sure it's not hidden by default if banner is removed

  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary min-h-screen">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar hide={hide} />
          <Hero />
        </div>
        <ValueCards />
        <About />
        <Capabilities />
        <Experience />
        <Works />
        <Education />
        <Tech />
        <Languages />
        <Strengths />
        
        {/* Contact & CTA */}
        <div className="relative z-0 mt-20">
          <ResumeCTA />
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
