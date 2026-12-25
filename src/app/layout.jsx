'use client';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './globals.css';
import ParticleBackground from './ParticleBackground';

function SidebarIcon({ href, icon, label, showTooltip = true, isClickable = true }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const iconContent = (
    <>
      {icon}
      {showTooltip && (
        <span 
          className={`absolute left-full ml-3 px-3 py-1 bg-slate-800 text-white text-xs rounded-md whitespace-nowrap transition-all duration-300 pointer-events-none ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
          }`}
        >
          {label}
        </span>
      )}
    </>
  );

  if (!isClickable) {
    return (
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative text-gray-400 hover:text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 pointer-events-auto cursor-pointer"
      >
        {iconContent}
      </div>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative text-gray-400 hover:text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 pointer-events-auto"
    >
      {iconContent}
    </a>
  );
}

export default function Layout({ children }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSocialOpen, setIsMobileSocialOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const location = useLocation();

  const isResumePage = location.pathname === '/resume';

  const handleDownloadPDF = async () => {
    // Get all resume content
    const resumeElement = document.querySelector('[data-resume-root]');
    if (!resumeElement) return;

    // Clone resume and force desktop layout for PDF capture
    const clone = resumeElement.cloneNode(true);
    clone.classList.add('resume-print');
    clone.style.width = '850px';
    clone.style.maxWidth = '980px';
    clone.style.position = 'fixed';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.boxShadow = 'none';
    document.body.appendChild(clone);

    clone.style.transform = 'none';
    setDownloading(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'), import('jspdf')
      ]);
      await document.fonts.ready;
      const rect = clone.getBoundingClientRect();
      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: rect.width,
        height: rect.height,
        windowWidth: rect.width,
        windowHeight: rect.height,
        scrollX: 0,
        scrollY: 0
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [rect.width, rect.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, rect.width, rect.height, undefined, 'FAST');

      pdf.save('Muhammad_Ahmed_Resume.pdf');

    } catch (error) {
      console.error('PDF export failed', error);
      window.alert('Could not export your résumé. Please try again.');
    } finally {
      setDownloading(false);
      if (clone && clone.parentNode) {
        clone.parentNode.removeChild(clone);
      }
    }
  };


  useEffect(() => {
    document.title = isResumePage ? 'Muhammad Ahmed | Résumé' : 'Muhammad Ahmed | Portfolio';
    setIsMobileMenuOpen(false);
    setIsMobileSocialOpen(false);
    const id = location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash, isResumePage]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Custom cursor ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    // Create cursor element
    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 99999;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(255,255,255,0.9);
      box-shadow: 0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(150,200,255,0.4);
      transition: width 0.25s ease, height 0.25s ease, background 0.25s ease, border 0.25s ease, box-shadow 0.25s ease;
      transform: translate(-50%, -50%);
      top: 0;
      left: -100px;
    `;
    document.body.appendChild(cursor);

    const onMouseMove = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      const isInteractive = e.target.closest('a,button,[role="button"],input,textarea,select,label[for]');

      if (isInteractive) {
        cursor.style.width  = '40px';
        cursor.style.height = '40px';
        cursor.style.background = 'transparent';
        cursor.style.border = '1.5px solid rgba(255,255,255,0.7)';
        cursor.style.boxShadow = '0 0 15px rgba(150,200,255,0.3)';
      } else {
        cursor.style.width  = '10px';
        cursor.style.height = '10px';
        cursor.style.background = 'rgba(255,255,255,0.9)';
        cursor.style.border = 'none';
        cursor.style.boxShadow = '0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(150,200,255,0.4)';
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
    };
  }, []);


  return (
    <div className="relative min-h-screen w-full bg-[#050510] text-white">
      <ParticleBackground />
      <div className="pointer-events-none fixed inset-0 bg-radial-gradient-fade" style={{ zIndex: 2 }} />
      {/* Left side social icons (desktop) */}
      {!isResumePage && (
        <div className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-6 transition-opacity duration-500">
          <SidebarIcon
            href="https://github.com/4hmed-n"
            label="GitHub"
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            }
          />
          <SidebarIcon
            href="mailto:ahmednuman3044@gmail.com"
            label="Email"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />
        </div>
      )}

      <nav
        className="px-3 sm:px-4 navbar-pill is-visible"
      >
        {isResumePage ? (
          <div data-header-shell className={`mx-auto w-full max-w-[920px] ${isScrolled 
              ? 'bg-slate-900/50 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/40' 
              : 'bg-slate-900/40 backdrop-blur-lg border border-white/10'
            } rounded-full`}
          >
            <div className="px-4 md:px-6 lg:px-10 py-4 flex items-center justify-between">
              <Link to="/#home" className="text-sm lg:text-lg font-bold tracking-tighter uppercase font-display">
                Muhammad Ahmed
              </Link>
              <button
                onClick={handleDownloadPDF} disabled={downloading}
                className="inline-flex items-center rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-400/40 px-4 md:px-5 py-2 text-[10px] md:text-xs uppercase tracking-widest text-yellow-200 hover:from-yellow-500/30 hover:to-orange-500/30 hover:border-yellow-400/70 hover:text-yellow-300 transition-all duration-300"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {downloading ? 'Preparing…' : 'Download PDF'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div data-header-shell className={`mx-auto w-full max-w-[920px] ${isScrolled 
                ? 'bg-slate-900/50 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/40' 
                : 'bg-slate-900/40 backdrop-blur-lg border border-white/10'
              } rounded-full`}
            >
              <div className="px-4 md:px-6 lg:px-10 py-4 flex items-center">
              {/* Mobile left social icon */}
              <div className="md:hidden relative">
                <button
                  onClick={() => setIsMobileSocialOpen((prev) => !prev)}
                  className="p-2 rounded-full border border-white/10 text-gray-300 hover:text-white transition-colors"
                  aria-label="Social links"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 20a9 9 0 0118 0" />
                  </svg>
                </button>
                {isMobileSocialOpen && (
                  <div className="absolute mt-3 left-0 z-50 rounded-2xl border border-white/10 bg-slate-900/90 backdrop-blur-xl p-2 space-y-2">
                    <a href="mailto:ahmednuman3044@gmail.com" className="flex items-center text-xs text-gray-200 px-3 py-2 rounded-full hover:bg-white/10">Gmail</a>
                    <a href="https://github.com/4hmed-n" target="_blank" rel="noopener noreferrer" className="flex items-center text-xs text-gray-200 px-3 py-2 rounded-full hover:bg-white/10">GitHub</a>
                  </div>
                )}
              </div>

              <div className="flex-1 text-center md:flex-none md:text-left lg:mr-8">
                <Link to="/#home" className="text-sm lg:text-lg font-bold tracking-tighter uppercase font-display">
                  Muhammad Ahmed
                </Link>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-gray-300 hover:text-white transition-colors p-2"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>

              <div className="hidden md:flex flex-1 items-center justify-center gap-4 lg:gap-8 text-xs uppercase tracking-widest text-gray-400 font-display">
                <a className="hover:text-sky-400 transition-colors duration-300" href="#skills">Skills</a>
                <a className="hover:text-sky-400 transition-colors duration-300" href="#projects">Projects</a>
                <a className="hover:text-sky-400 transition-colors duration-300" href="#contact">Contact</a>
                <a className="hover:text-sky-400 transition-colors duration-300" href="#about">About</a>
              </div>

              <Link
                to="/resume"
                className="hidden md:inline-flex ml-auto lg:ml-10 items-center rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/40 px-5 py-2 text-xs uppercase tracking-widest text-gray-200 hover:from-blue-500/30 hover:to-cyan-500/30 hover:border-blue-400/70 hover:text-sky-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
              >
                Resume
              </Link>
              </div>
            </div>
            {isMobileMenuOpen && (
              <div className="md:hidden mt-3 px-4 pb-4 pt-3 space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl">
                <a onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-gray-400 hover:text-sky-400 transition-colors py-2" href="#skills">Skills</a>
                <a onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-gray-400 hover:text-sky-400 transition-colors py-2" href="#projects">Projects</a>
                <a onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-gray-400 hover:text-sky-400 transition-colors py-2" href="#contact">Contact</a>
                <a onClick={() => setIsMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-gray-400 hover:text-sky-400 transition-colors py-2" href="#about">About</a>
                <Link
                  to="/resume"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-center rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/40 px-5 py-2 text-xs uppercase tracking-widest text-gray-200"
                >
                  Resume
                </Link>
              </div>
            )}
          </>
        )}
      </nav>
      <main className="relative" style={{ zIndex: 10 }}>{children}</main>
    </div>
  );
}