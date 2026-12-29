import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { ConcernsPage } from './pages/ConcernsPage';
import { ResultsPage } from './pages/ResultsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BookingPage } from './pages/BookingPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/dermatologie" element={<ServicesPage mode="medical" />} />
            <Route path="/esthetique" element={<ServicesPage mode="aesthetic" />} />
            <Route path="/soins/:slug" element={<TreatmentDetailPage />} />
            <Route path="/preoccupations" element={<ConcernsPage />} />
            <Route path="/resultats" element={<ResultsPage />} />
            <Route path="/avis" element={<ReviewsPage />} />
            <Route path="/rendez-vous" element={<BookingPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/confidentialite" element={<LegalPage kind="privacy" />} />
            <Route path="/mentions-legales" element={<LegalPage kind="legal" />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
