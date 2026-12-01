import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.');
  return (
    <div className="container page-content not-found">
      <AnimatedSection>
        <p className="eyebrow">404 · Page not found</p>
        <h1>This page took a <span>wrong turn.</span></h1>
        <p className="page-intro__lead">The page may have moved, or the address might be incorrect.</p>
        <Link className="button button--primary" to="/">
          <ArrowLeft size={17} aria-hidden="true" /><span>Back to home</span>
        </Link>
      </AnimatedSection>
    </div>
  );
}
