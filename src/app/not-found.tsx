import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full min-h-[calc(100vh-84px)] bg-graph-paper flex items-center justify-center px-6 py-24 focus:outline-none"
    >
      <div className="max-w-lg w-full bg-white border border-[#2f355c]/18 rounded-[2px] p-8 sm:p-12 shadow-[0_24px_60px_-34px_rgba(47,53,92,0.28)] relative text-center">
        <span
          aria-hidden="true"
          className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#e7472b]"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#e7472b]"
        />

        <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#e7472b] font-bold mb-3">
          Error 404 · Route Not Found
        </p>

        <h1 className="font-typewriter text-7xl sm:text-8xl text-[#2f355c] leading-none mb-4">
          404
        </h1>

        <p className="text-sm sm:text-[15px] text-[#4a5070] font-light leading-[1.8] mb-8">
          Looks like this query returned zero rows. The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>

        <Link
          href="/"
          className="btn-editorial-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em]"
        >
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
