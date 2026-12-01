import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Education from './pages/Education';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function RoutedPage({ children }) {
  return <PageTransition>{children}</PageTransition>;
}

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<RoutedPage><Home /></RoutedPage>} />
          <Route path="/about" element={<RoutedPage><About /></RoutedPage>} />
          <Route path="/experience" element={<RoutedPage><Experience /></RoutedPage>} />
          <Route path="/skills" element={<RoutedPage><Skills /></RoutedPage>} />
          <Route path="/education" element={<RoutedPage><Education /></RoutedPage>} />
          <Route path="/contact" element={<RoutedPage><Contact /></RoutedPage>} />
          <Route path="*" element={<RoutedPage><NotFound /></RoutedPage>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
