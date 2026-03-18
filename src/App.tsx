import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import SummaryMore from './components/SummaryMore';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { useTheme } from './hooks/useTheme';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const toggleTheme = useTheme();
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Nav onToggleTheme={toggleTheme} />
      <Hero />
      <main id="main">
        <About />
        <Projects />
        <SummaryMore />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
