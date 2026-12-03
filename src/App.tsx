import React, { useState, useRef, useCallback } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { CitylinkHero } from '../citylink_movers_hero_section';
import { SiteHeader } from './components/SiteHeader';
import { ServicesSection } from './components/ServicesSection';
import { AboutAndWhySection } from './components/AboutAndWhySection';
import { TestimonialsAndPlanSection } from './components/TestimonialsAndPlanSection';
import { CoverageAndFaqSection } from './components/CoverageAndFaqSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ServicePage } from './pages/ServicePage';
import { AreaPage } from './pages/AreaPage';
import { AboutPage } from './pages/AboutPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { BlogArchivePage } from './pages/BlogArchivePage';
import { BlogPostPage } from './pages/BlogPostPage';
import { LegalPage } from './pages/LegalPage';
import { ContactPage } from './pages/ContactPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  findAreaBySlug,
  findBlogPost,
  findServiceBySlug,
} from './data/siteData';

function DynamicSlugResolver({
  onOpenWhatsApp,
}: {
  onOpenWhatsApp: (msg?: string) => void;
}) {
  const location = useLocation();
  const slug = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();

  const service = findServiceBySlug(slug);
  if (service) {
    return <ServicePage service={service} onOpenWhatsApp={onOpenWhatsApp} />;
  }

  const area = findAreaBySlug(slug);
  if (area) {
    return <AreaPage area={area} />;
  }

  const blogPost = findBlogPost(slug);
  if (blogPost) {
    return <BlogPostPage post={blogPost} />;
  }

  return <NotFoundPage />;
}

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const quoteCardRef = useRef<HTMLDivElement>(null);

  const [selectedServiceId, setSelectedServiceId] = useState('home');
  const [quoteHighlight, setQuoteHighlight] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappMessage, setWhatsappMessage] = useState(
    "Hi Citylink Movers, I'd like an instant fixed quote for a move."
  );

  const handleScrollToQuote = useCallback(() => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        quoteCardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        setQuoteHighlight(true);
        setTimeout(() => setQuoteHighlight(false), 1200);
      }, 120);
      return;
    }
    quoteCardRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    setQuoteHighlight(true);
    setTimeout(() => setQuoteHighlight(false), 1200);
  }, [location.pathname, navigate]);

  const handleSelectForQuote = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      handleScrollToQuote();
    },
    [handleScrollToQuote]
  );

  const handleOpenWhatsAppWithText = useCallback((prefill?: string) => {
    if (prefill) setWhatsappMessage(prefill);
    setWhatsappOpen(true);
  }, []);

  const isContactPage = location.pathname.replace(/\/+$/, '') === '/contact';
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans antialiased selection:bg-red-600 selection:text-white overflow-x-hidden">
      <SiteHeader
        onSelectService={(id) => setSelectedServiceId(id)}
        onScrollToQuote={handleScrollToQuote}
        onOpenWhatsApp={() => handleOpenWhatsAppWithText()}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <CitylinkHero
                  selectedServiceId={selectedServiceId}
                  onSelectServiceId={setSelectedServiceId}
                  onOpenWhatsAppWithText={handleOpenWhatsAppWithText}
                  onNavigatePath={(path) => navigate(path)}
                  quoteCardRef={quoteCardRef}
                  quoteHighlight={quoteHighlight}
                />
                <ServicesSection onSelectForQuote={handleSelectForQuote} />
                <AboutAndWhySection />
                <TestimonialsAndPlanSection
                  onScrollToQuote={handleScrollToQuote}
                />
                <CoverageAndFaqSection />
              </>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/testimonial" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogArchivePage />} />
          <Route path="/blog/:page" element={<BlogArchivePage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/cookie-policy" element={<LegalPage type="cookie" />} />
          <Route
            path="/term-and-conditions"
            element={<LegalPage type="terms" />}
          />
          <Route
            path="/cancellation-policy"
            element={<LegalPage type="cancellation" />}
          />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route
            path="*"
            element={
              <DynamicSlugResolver
                onOpenWhatsApp={handleOpenWhatsAppWithText}
              />
            }
          />
        </Routes>
      </main>

      <ContactAndFooter
        hideContactForm={!isHomePage && !isContactPage}
        whatsappOpen={whatsappOpen}
        setWhatsappOpen={setWhatsappOpen}
        whatsappMessage={whatsappMessage}
        setWhatsappMessage={setWhatsappMessage}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
