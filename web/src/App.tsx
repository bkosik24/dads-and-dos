import './styles/global.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionDivider from './components/SectionDivider';
import About from './components/About';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <SectionDivider color="var(--cream)" flip />
      <Newsletter />
      <SectionDivider color="var(--ink)" />
      <Footer />
    </>
  );
}

export default App;
