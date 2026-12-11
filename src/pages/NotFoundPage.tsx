import React from 'react';
import { useLocation } from 'react-router-dom';
import { TechBackground } from '../components/common/TechBackground';
import { SEOHead } from '../components/common/SEOHead';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { Button } from '../components/ui/Button';
import { AlertTriangle, ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <div className="relative min-h-[75vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#03050A]">
      <SEOHead
        title="404 - Page Not Found | Sree Nexora Tech"
        description="The page you are looking for is not available right now."
        canonicalPath={pathname}
        noIndex={true}
      />

      <TechBackground />

      <ScrollReveal direction="up" className="relative z-10 max-w-xl w-full text-center">
        <div className="p-8 sm:p-12 rounded-[24px] bg-[#070D18]/90 border border-[#258BFF]/25 backdrop-blur-xl shadow-[0_20px_50px_rgba(3,5,10,0.9)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase mb-6 bg-[#03050A] border border-amber-500/35 text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>ERROR 404 • NOT FOUND</span>
          </div>

          <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-[#258BFF] via-[#00C8FF] to-[#1264FF] bg-clip-text text-transparent">
            404
          </h1>

          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            Page Not Found
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#AAB7C8] leading-relaxed">
            The page you are looking for doesn&apos;t exist or is currently under construction.
            Please check back later or return to the homepage.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href="/"
              variant="glow"
              size="md"
              leftIcon={<Home className="w-4 h-4" />}
            >
              Back to Home
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="md"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

