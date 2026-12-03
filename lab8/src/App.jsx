import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import Offerings from './components/Offerings/Offerings';
import Projects from './components/Projects/Projects';
import Testimonials from './components/Testimonials/Testimonials';

function App() {
  return (
    <div className="page">
      <Hero />
      <main>
        <About />
        <Experience />
        <Offerings />
        <Projects />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
