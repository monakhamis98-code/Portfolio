import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer"
import ProjectDetails from "./pages/ProjectDetails"

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <About />
            <Education />
            <Projects />
            <Contact />
          </>
        } />

        <Route path="/project/:id" element={<ProjectDetails />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;