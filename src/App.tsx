import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {BenefitsSection} from './components/BenefitsSection';
import {PortfolioSection} from './components/PortfolioSection';
import {ProcessSection} from './components/ProcessSection';
import {ContactsSection} from './components/ContactsSection';
import {Footer} from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <BenefitsSection />
        <PortfolioSection />
        <ProcessSection />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
}
