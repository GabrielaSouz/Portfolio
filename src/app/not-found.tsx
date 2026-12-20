"use client"

import Link from "next/link"
import { ArrowLeft, Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F8] px-6">
      <div className="text-center">
        <h1 className="text-[120px] font-bold leading-none tracking-tighter text-[#8875B2] md:text-[180px]">
          404
        </h1>
        
        <div className="mb-8 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#8875B2]">
          <div className="h-px w-12 bg-[#8875B2]" />
          <span>PAGE NOT FOUND</span>
          <div className="h-px w-12 bg-[#8875B2]" />
        </div>

        <p className="mb-12 max-w-md text-sm text-[#716C76]">
          Oops! The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#25232A] px-6 py-3 text-[11px] font-semibold tracking-wider text-white transition hover:bg-[#8875B2]"
          >
            <Home size={16} />
            Back to Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 border-2 border-[#25232A] px-6 py-3 text-[11px] font-semibold tracking-wider text-[#25232A] transition hover:bg-[#25232A] hover:text-white"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>

        <p className="mt-12 text-[10px] text-[#99939F]">
          © 2026 Gabi de Souza. All rights reserved.
        </p>
      </div>
    </div>
  )
}
