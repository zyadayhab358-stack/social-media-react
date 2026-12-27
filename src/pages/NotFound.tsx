import { Link, useNavigate } from "react-router-dom";
import { focusRing } from "../helpers/focusRing";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-64px)] bg-background text-foreground flex items-center justify-center overflow-hidden px-5">

      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-lg text-center">

        {/* Error Code */}
        <div className="relative inline-block">

          <h1 className="text-[120px] md:text-[160px] font-extrabold leading-none tracking-tighter bg-gradient-to-b from-violet-400 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
            404
          </h1>

          <span className="absolute top-2 -right-3 w-4 h-4 rounded-full bg-violet-400 shadow-lg shadow-violet-500/50 motion-safe:animate-pulse" />

        </div>

        {/* Badge */}
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 text-primary text-[10px] tracking-[2px] font-semibold">

          <span className="w-1.5 h-1.5 rounded-full bg-primary" />

          PAGE NOT FOUND

        </div>

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold mt-5">
          Oops! Lost in space?
        </h2>

        {/* Description */}
        <p className="text-default-500 text-sm md:text-base leading-7 mt-4 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist, may have been moved, or is temporarily unavailable.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">

          <Link
            to="/"
            className={`${focusRing} px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition duration-200 shadow-lg shadow-violet-600/20`}
          >
            Go Home
          </Link>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className={`${focusRing} px-6 py-3 rounded-xl border border-divider bg-content1 hover:bg-default-100 text-foreground text-sm font-semibold transition duration-200`}
          >
            Go Back
          </button>

        </div>

        {/* Error Code Footer */}
        <div className="mt-16 flex items-center justify-center gap-2 text-[11px] text-default-600">

          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />

          Error Code: 404

        </div>

      </div>

    </div>
  );
}