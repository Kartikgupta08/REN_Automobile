import { ThemeProvider } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedModels from './components/FeaturedModels';
import SpecsHighlights from './components/SpecsHighlights';
import ModelViewer3D from './components/ModelViewer3D';
import Technology from './components/Technology';
import MediaGallery from './components/MediaGallery';
import Configurator from './components/Configurator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/globals.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        {/* Skip Link for Accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main id="main-content">
          {/* Hero Section */}
          <Hero />

          {/* Featured Models Carousel */}
          <FeaturedModels />

          {/* Specs & Highlights */}
          <SpecsHighlights />

          {/* 3D Model Viewer */}
          <ModelViewer3D />

          {/* Technology & Features */}
          <Technology />

          {/* Media Gallery */}
          <MediaGallery />

          {/* Configurator */}
          <Configurator />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App
