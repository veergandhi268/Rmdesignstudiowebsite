import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import type { PageRoute } from '../types';

interface ContactPageProps {
  isMuted: boolean;
  isHeroPlaying: boolean;
  onNavigate: (page: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  isMuted,
  isHeroPlaying,
  onNavigate,
}) => {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const heroVideoSrc = isMobileViewport
    ? '/videos/contact-studio-mobile.mp4'
    : '/videos/contact-studio.mp4';
  const heroPosterSrc = isMobileViewport
    ? '/images/contact-poster-mobile.jpg'
    : '/images/contact-poster-desktop.jpg';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [hasVideoStarted, setHasVideoStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted, isMobileViewport]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isHeroPlaying) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHeroPlaying, isMobileViewport]);

  useEffect(() => {
    const video = videoRef.current;
    const section = heroSectionRef.current;
    if (!video || !section || !isHeroPlaying) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [isHeroPlaying, isMobileViewport]);

  const handleVideoLoadedData = () => {
    const video = videoRef.current;
    if (!video || !isHeroPlaying) return;
    void video.play().catch(() => {});
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setPhone('');
    setCity('');
    setMessage('');
  };

  const mailtoHref = `mailto:rishamdesignstudio@gmail.com?subject=${encodeURIComponent(
    `New Interior Design Inquiry${city ? ` — ${city}` : ''}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nLocation: ${city}\n\nProject Brief:\n${message}`
  )}`;

  return (
    <div className="bg-[#F5F1EB] text-[#161412]">
      {/* 1. Full-Bleed Hero Architectural Video (Home Hero Parity) */}
      <section
        ref={heroSectionRef}
        className="relative w-full h-[100svh] min-h-[540px] sm:min-h-[660px] overflow-hidden bg-[#171411]"
      >
        <video
          ref={videoRef}
          src={heroVideoSrc}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onLoadedData={handleVideoLoadedData}
          onPlaying={() => setHasVideoStarted(true)}
          onTimeUpdate={() => {
            if (!hasVideoStarted && videoRef.current && videoRef.current.currentTime > 0) {
              setHasVideoStarted(true);
            }
          }}
          className="absolute inset-0 z-0 w-full h-full object-cover object-center"
          style={{
            transform: `translate3d(0, 0, 0) scale(${isMobileViewport ? 1.01 : 1.06})`,
            backfaceVisibility: 'hidden',
          }}
        />
        <img
          src={heroPosterSrc}
          alt=""
          fetchPriority="high"
          decoding="sync"
          className={`pointer-events-none absolute inset-0 z-[1] w-full h-full object-cover object-center transition-opacity duration-200 ${
            hasVideoStarted ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            transform: `translate3d(0, 0, 0) scale(${isMobileViewport ? 1.01 : 1.06})`,
          }}
        />

        {/* Restrained Top & Bottom Gradient Scrim for White Header & Hero Lockup */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#12100E]/58 via-[#12100E]/20 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#12100E]/72 via-[#12100E]/22 to-transparent"
          aria-hidden="true"
        />

        {/* Editorial Hero Overlay & Scroll-Down Trigger */}
        <div className="relative z-20 h-full mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 flex flex-col justify-end pb-10 sm:pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl animate-fade-up">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="inline-block w-7 h-px bg-[#FAF7F2]/65" />
                <p className="font-editorial italic text-[13px] sm:text-[15px] text-[#FAF7F2]/88">
                  Private Consultations
                </p>
              </div>

              <h1 className="font-display-serif font-normal text-[#FAF7F2] text-[34px] sm:text-[52px] lg:text-[68px] leading-[1.01] tracking-[-0.015em]">
                Design Starts
                <br />
                <span className="italic font-light tracking-[0.01em] text-[#EAE3D7]">
                  With a Conversation
                </span>
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-4 sm:gap-7 md:gap-4 animate-fade-up-delayed">
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center gap-2.5 text-[#FAF7F2] font-editorial italic text-[15px] sm:text-[16px] border-b border-[#FAF7F2]/70 pb-0.5 cursor-pointer"
              >
                <span>Project Inquiry Form</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[1.3] transition-transform duration-500 group-hover:translate-y-1" />
              </button>

              <a
                href={STUDIO_CONTACT.phoneHref}
                className="group inline-flex items-center gap-2.5 text-[#FAF7F2]/85 hover:text-[#FAF7F2] font-editorial text-[14px] transition-colors"
              >
                <span className="editorial-link pb-0.5">{STUDIO_CONTACT.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scroll-Revealed Direct Contact Coordinates & Architectural Inquiry Form */}
      <section
        id="contact-form-section"
        className="py-14 sm:py-28 border-b border-[#161412]/14"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Studio Statement + Direct Telephone & Email */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[12px] sm:text-[13px] tracking-[0.03em] text-[#161412]">
                    RM DESIGN STUDIO
                  </span>
                </div>
                <p className="font-editorial text-[21px] sm:text-[25px] leading-[1.42] text-[#161412]/88">
                  RM Design Studio undertakes tailored residential and commercial interior design
                  projects from spatial concept through turnkey execution.
                </p>
              </div>

              {/* Direct Telephone, Email, Office Address & Hours — Uniform Hairline Rows */}
              <div className="border-t border-b border-[#161412]/12 divide-y divide-[#161412]/12">
                <div className="py-5 sm:py-6 space-y-2.5">
                  <div>
                    <span className="kelly-wordmark-left uppercase text-[11.5px] sm:text-[12.5px] tracking-[0.03em] text-[#161412]">
                      DIRECT TELEPHONE
                    </span>
                  </div>
                  <div>
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="group inline-flex items-center gap-3 font-editorial text-[20px] sm:text-[23px] leading-[1.35] text-[#161412]"
                    >
                      <Phone className="w-4 h-4 stroke-[1.3] text-[#8E7961] shrink-0" />
                      <span className="editorial-link pb-0.5">{STUDIO_CONTACT.phone}</span>
                    </a>
                  </div>
                </div>

                <div className="py-5 sm:py-6 space-y-2.5">
                  <div>
                    <span className="kelly-wordmark-left uppercase text-[11.5px] sm:text-[12.5px] tracking-[0.03em] text-[#161412]">
                      STUDIO EMAIL
                    </span>
                  </div>
                  <div>
                    <a
                      href={STUDIO_CONTACT.emailHref}
                      className="group inline-flex items-center gap-3 font-editorial text-[19px] sm:text-[22px] leading-[1.35] text-[#161412] break-words"
                    >
                      <Mail className="w-4 h-4 stroke-[1.3] text-[#8E7961] shrink-0" />
                      <span className="editorial-link pb-0.5">{STUDIO_CONTACT.email}</span>
                    </a>
                  </div>
                </div>

                <div className="py-5 sm:py-6 space-y-2.5">
                  <div>
                    <span className="kelly-wordmark-left uppercase text-[11.5px] sm:text-[12.5px] tracking-[0.03em] text-[#161412]">
                      STUDIO OFFICE
                    </span>
                  </div>
                  <address className="not-italic font-editorial text-[18px] sm:text-[20px] leading-[1.52] text-[#161412]">
                    {STUDIO_CONTACT.addressLines.map((line, i) => (
                      <React.Fragment key={line}>
                        {line}
                        {i < STUDIO_CONTACT.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </address>
                  <div className="pt-1">
                    <a
                      href={STUDIO_CONTACT.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-editorial italic text-[14.5px] text-[#161412] border-b border-[#161412]/65 hover:border-[#161412] pb-0.5 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 stroke-[1.3] text-[#8E7961]" />
                      <span>Open in Google Maps</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>

                <div className="py-5 sm:py-6 space-y-2.5">
                  <div>
                    <span className="kelly-wordmark-left uppercase text-[11.5px] sm:text-[12.5px] tracking-[0.03em] text-[#161412]">
                      CONSULTATION HOURS
                    </span>
                  </div>
                  <p className="font-editorial text-[18px] sm:text-[19px] leading-[1.48] text-[#161412]">
                    Monday – Saturday · 10:30 AM – 6:30 PM IST
                  </p>
                  <p className="font-editorial italic text-[14.5px] text-[#6E655B]">
                    Private studio appointments upon request
                  </p>
                </div>

                <div className="py-5 sm:py-6 space-y-3">
                  <div>
                    <span className="kelly-wordmark-left uppercase text-[11.5px] sm:text-[12.5px] tracking-[0.03em] text-[#161412]">
                      SOCIAL HANDLES
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 font-editorial text-[18px] sm:text-[20px] leading-[1.35] text-[#161412]"
                    >
                      <Instagram className="w-4 h-4 stroke-[1.3] text-[#8E7961] shrink-0" />
                      <span className="editorial-link pb-0.5">{STUDIO_CONTACT.instagramHandle}</span>
                    </a>
                    <a
                      href={STUDIO_CONTACT.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 font-editorial text-[18px] sm:text-[20px] leading-[1.35] text-[#161412]"
                    >
                      <Facebook className="w-4 h-4 stroke-[1.3] text-[#8E7961] shrink-0" />
                      <span className="editorial-link pb-0.5">{STUDIO_CONTACT.facebookLabel}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Contact Form */}
            <div className="lg:col-span-7 bg-[#EAE3D7]/55 border border-[#161412]/12 p-6 sm:p-11 lg:p-14">
              <div className="pb-6 border-b border-[#161412]/14 flex items-baseline justify-between gap-4">
                <div>
                  <div>
                    <span className="kelly-wordmark-left uppercase text-[11.5px] sm:text-[12.5px] tracking-[0.03em] text-[#161412]">
                      PROJECT INQUIRY
                    </span>
                  </div>
                  <h2 className="font-display-serif text-[30px] sm:text-[36px] leading-tight mt-2">
                    Share Your Space With Us
                  </h2>
                </div>
              </div>

              {submitted ? (
                <div className="py-14 space-y-6">
                  <div className="w-11 h-11 border border-[#24352C] flex items-center justify-center text-[#24352C]">
                    <Check className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <h3 className="font-display-serif text-[30px] leading-snug">
                    Thank you{fullName ? `, ${fullName}` : ''}. Your inquiry has been noted.
                  </h3>
                  <p className="font-editorial text-[15px] leading-[1.7] text-[#6E655B] max-w-lg">
                    Our studio team reviews every project inquiry personally and will reach out
                    shortly. You may also open your email client to dispatch your message directly to{' '}
                    <span className="text-[#161412]">rishamdesignstudio@gmail.com</span>.
                  </p>

                  <div className="flex flex-wrap items-center gap-6 pt-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#161412] text-[#FAF7F2] hover:bg-[#24352C] transition-colors font-editorial italic text-[14px]"
                    >
                      <span>Open in Email App</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.3]" />
                    </a>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="editorial-link font-editorial italic text-[14px] text-[#6E655B] hover:text-[#161412] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-8 space-y-7">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <div className="mb-1.5">
                        <label
                          htmlFor="contact-name"
                          className="kelly-wordmark-left uppercase text-[11px] sm:text-[11.5px] tracking-[0.03em] text-[#161412]/80"
                        >
                          FULL NAME *
                        </label>
                      </div>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-transparent border-b border-[#161412]/28 focus:border-[#161412] outline-none py-2.5 font-editorial text-[15px] placeholder:text-[#6E655B]/55 transition-colors"
                      />
                    </div>

                    <div>
                      <div className="mb-1.5">
                        <label
                          htmlFor="contact-email"
                          className="kelly-wordmark-left uppercase text-[11px] sm:text-[11.5px] tracking-[0.03em] text-[#161412]/80"
                        >
                          EMAIL ADDRESS *
                        </label>
                      </div>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full bg-transparent border-b border-[#161412]/28 focus:border-[#161412] outline-none py-2.5 font-editorial text-[15px] placeholder:text-[#6E655B]/55 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <div className="mb-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="kelly-wordmark-left uppercase text-[11px] sm:text-[11.5px] tracking-[0.03em] text-[#161412]/80"
                        >
                          PHONE NUMBER *
                        </label>
                      </div>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 00000"
                        className="w-full bg-transparent border-b border-[#161412]/28 focus:border-[#161412] outline-none py-2.5 font-editorial text-[15px] placeholder:text-[#6E655B]/55 transition-colors"
                      />
                    </div>

                    <div>
                      <div className="mb-1.5">
                        <label
                          htmlFor="contact-city"
                          className="kelly-wordmark-left uppercase text-[11px] sm:text-[11.5px] tracking-[0.03em] text-[#161412]/80"
                        >
                          LOCATION
                        </label>
                      </div>
                      <input
                        id="contact-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City / Area"
                        className="w-full bg-transparent border-b border-[#161412]/28 focus:border-[#161412] outline-none py-2.5 font-editorial text-[15px] placeholder:text-[#6E655B]/55 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div>
                    <div className="mb-1.5">
                      <label
                        htmlFor="contact-brief"
                        className="kelly-wordmark-left uppercase text-[11px] sm:text-[11.5px] tracking-[0.03em] text-[#161412]/80"
                      >
                        PROJECT BRIEF *
                      </label>
                    </div>
                    <textarea
                      id="contact-brief"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the residence or commercial space, approximate sq. ft. and preferred timeline..."
                      className="w-full bg-transparent border-b border-[#161412]/28 focus:border-[#161412] outline-none py-2.5 font-editorial text-[15px] resize-none placeholder:text-[#6E655B]/55 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-between px-7 py-4 bg-[#161412] text-[#FAF7F2] hover:bg-[#24352C] transition-colors font-editorial italic text-[15px] cursor-pointer"
                  >
                    <span>Submit Inquiry</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.3]" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-[#161412]/14 flex flex-wrap items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="group inline-flex items-center gap-3 font-editorial italic text-[14.5px] text-[#161412] cursor-pointer"
            >
              <span className="editorial-link pb-0.5">Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="group inline-flex items-center gap-3 font-editorial italic text-[14.5px] text-[#6E655B] hover:text-[#161412] cursor-pointer"
            >
              <span className="editorial-link pb-0.5">About Us</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
