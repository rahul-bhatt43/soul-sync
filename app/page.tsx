import Image from "next/image";
import { Mail, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-white font-sans">

      {/* Header/Nav */}
      <header className="absolute top-0 left-0 right-0 z-20 px-6 py-8">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-black"></div>
            <span className="text-xl font-serif font-bold text-black">Soul Sync</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden">

        {/* Background Image - Subtle */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/main-bg.png"
            alt="Background"
            fill
            className="object-cover object-center opacity-10"
            priority
            quality={100}
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center">

          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-2 text-sm font-medium text-black/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-black"></span>
            </span>
            Premium Domain Available
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 text-6xl font-serif font-bold tracking-tight text-black sm:text-7xl md:text-8xl lg:text-9xl">
            Soul Sync
          </h1>

          {/* Subheading */}
          <p className="mb-4 text-2xl font-light text-black/70 sm:text-3xl md:text-4xl">
            The Future of Connection
          </p>

          {/* Description */}
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-black/60 sm:text-xl">
            A premium domain crafted for the next generation of dating platforms.
            Build meaningful connections and create synced experiences that matter.
          </p>

          {/* CTA Section */}
          <div className="mx-auto max-w-md space-y-4">

            {/* Primary CTA */}
            <a
              href="mailto:rahulbhatt3578@gmail.com"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-black px-8 py-4 text-lg font-medium text-white transition-all hover:bg-black/90 hover:gap-4 active:scale-95"
            >
              <Mail className="h-5 w-5" />
              <span>Get in Touch</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Email Display */}
            <p className="text-sm text-black/50">
              rahulbhatt3578@gmail.com
            </p>
          </div>

        </div>
      </section>

      {/* Features/Benefits Section */}
      <section className="relative z-10 border-t border-black/10 bg-white/50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-3">

            <div className="group text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-black/5 transition-colors group-hover:bg-black/10">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-black">Memorable</h3>
              <p className="text-sm leading-relaxed text-black/60">
                Short, catchy, and easy to remember - perfect for building a lasting brand.
              </p>
            </div>

            <div className="group text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-black/5 transition-colors group-hover:bg-black/10">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-black">Perfect Fit</h3>
              <p className="text-sm leading-relaxed text-black/60">
                Ideal for dating apps, relationship platforms, and connection-focused services.
              </p>
            </div>

            <div className="group text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-black/5 transition-colors group-hover:bg-black/10">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-black">Premium</h3>
              <p className="text-sm leading-relaxed text-black/60">
                A unique, high-value domain that sets your brand apart from the competition.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-black/10 px-6 py-8 text-center">
        <p className="text-sm text-black/40">
          &copy; {new Date().getFullYear()} Soul Sync. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}
