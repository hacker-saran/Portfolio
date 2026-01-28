import { BrowserRouter } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { usePortfolioData } from './hooks/usePortfolioData';

function App() {
    const { personal, hero } = usePortfolioData();

    return (
        <BrowserRouter>
            <div className="bg-dark min-h-screen text-white selection:bg-primary selection:text-white">
                <Helmet>
                    <title>{personal.name} - {personal.title}</title>
                    <meta name="description" content={hero.description} />
                    <meta name="theme-color" content="#0f172a" />
                </Helmet>

                <Header />

                <main>
                    <Hero />
                    <About />
                    <Experience />
                    <Education />
                    <Projects />
                    <Skills />
                    <Certifications />
                    <Contact />
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
