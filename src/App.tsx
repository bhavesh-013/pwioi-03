import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CampusProvider } from './context/CampusContext';
import { PublishingProvider } from './context/PublishingContext';
import { GalleryItem, StudentShowcaseItem } from './types';
import { ScrollToTop } from './components/ScrollToTop';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';
import { ReportModal } from './components/ReportModal';
import { HomePage } from './pages/HomePage';
import { CampusesPage } from './pages/CampusesPage';
import { CampusDetailPage } from './pages/CampusDetailPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { StudentDetailPage } from './pages/StudentDetailPage';
import { ShowcaseDirectoryPage } from './pages/ShowcaseDirectoryPage';
import { ShowcaseStoryPage } from './pages/ShowcaseStoryPage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { ClubsPage } from './pages/ClubsPage';
import { ClubDetailPage } from './pages/ClubDetailPage';
import { CampusLifePage } from './pages/CampusLifePage';
import { FacultyPage } from './pages/FacultyPage';
import { FacultyDetailPage } from './pages/FacultyDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { LoginPortalPage } from './pages/LoginPortalPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppShell() {
  const [lightboxState, setLightboxState] = useState<{ items: GalleryItem[]; index: number | null }>({
    items: [],
    index: null,
  });
  const [reportRecords, setReportRecords] = useState<StudentShowcaseItem[] | null>(null);

  const openLightbox = (items: GalleryItem[], index: number) => {
    setLightboxState({ items, index });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[var(--campus-ink)]">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-[var(--campus-ink)] focus:border focus:border-[var(--campus-primary)] focus:rounded-[8px]"
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenLightbox={openLightbox}
                onOpenReport={(recs) => setReportRecords(recs)}
              />
            }
          />
          <Route path="/campuses" element={<CampusesPage />} />
          <Route path="/campuses/:city" element={<CampusDetailPage />} />

          {/* Students & Rockstar Directory */}
          <Route path="/students" element={<ShowcasePage onOpenReport={(recs) => setReportRecords(recs)} />} />
          <Route path="/students/soh" element={<Navigate to="/academics" replace />} />
          <Route path="/students/:id" element={<StudentDetailPage />} />
          <Route path="/main-characters" element={<Navigate to="/students" replace />} />

          {/* Events */}
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage onOpenLightbox={openLightbox} />} />

          {/* Academics */}
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/academics/soh" element={<Navigate to="/academics" replace />} />
          <Route path="/academics/soh/*" element={<Navigate to="/academics" replace />} />
          <Route path="/academics/:school" element={<AcademicsPage />} />
          <Route path="/academics/:school/:code" element={<CourseDetailPage />} />

          {/* Clubs */}
          <Route path="/clubs" element={<ClubsPage />} />
          <Route path="/clubs/:id" element={<ClubDetailPage />} />

          {/* Internships & Startups Showcase */}
          <Route path="/showcase" element={<ShowcaseDirectoryPage />} />
          <Route path="/showcase/:id" element={<ShowcaseStoryPage />} />

          {/* Faculty */}
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/faculty/:id" element={<FacultyDetailPage />} />

          {/* Campus Life, Gallery, Feedback & Account */}
          <Route path="/campus-life" element={<CampusLifePage />} />
          <Route path="/gallery" element={<GalleryPage onOpenLightbox={openLightbox} />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/login" element={<LoginPortalPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(index) => setLightboxState((prev) => ({ ...prev, index }))}
      />
      <ReportModal
        open={reportRecords !== null}
        records={reportRecords ?? []}
        onClose={() => setReportRecords(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CampusProvider>
        <PublishingProvider>
          <AppShell />
        </PublishingProvider>
      </CampusProvider>
    </BrowserRouter>
  );
}
