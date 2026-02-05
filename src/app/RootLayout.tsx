import { useEffect, useId, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { getTryItVisitCount } from "../features/tryit/counter";

const navLinkBase = "navlink";
const navLinkActive = "navlink-active";

export function RootLayout() {
  const visitCount = getTryItVisitCount();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const drawerId = useId();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen">
      <a href="#main" className="skiplink">
        Skip to content
      </a>

      <header className="topbar">
        <div className="signal-line opacity-60" />

        <div className="container-page">
          {/* Top row */}
          <div className="topbar-inner">
            <div className="flex items-center min-w-0 gap-3">
              <span className="brand-chip">CC</span>

              <div className="min-w-0 leading-tight">
                <div className="text-sm font-semibold truncate">CLEARCUT (DEMO)</div>
                <div className="hidden text-xs truncate sm:block text-neutral-600">
                  A better hiring signal in an AI-native world
                </div>
              </div>
            </div>

            {/* Desktop nav */}
            <nav aria-label="Primary navigation" className="items-center hidden gap-5 md:flex">
              <NavLink to="/" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : ""}`} end>
                Home
              </NavLink>
              <NavLink to="/problem" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : ""}`}>
                Problem
              </NavLink>
              <NavLink to="/task" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : ""}`}>
                The Task
              </NavLink>
              <NavLink
                to="/ai-usage-logs"
                className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : ""}`}
              >
                AI Usage Logs
              </NavLink>
              <NavLink
                to="/hiring-report"
                className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : ""}`}
              >
                Hiring Report
              </NavLink>
              <NavLink to="/try-it" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : ""}`}>
                Try It
              </NavLink>
            </nav>

            {/* Right side: visits on desktop, hamburger on mobile */}
            <div className="flex items-center gap-2">
              <div className="hidden md:block visit-pill">
                <div className="text-xs text-neutral-500">Demo visits (local)</div>
                <div className="text-sm font-medium text-neutral-900 tabular-nums">{visitCount ?? "—"}</div>
              </div>

              <button
                type="button"
                className="nav-toggle"
                aria-label="Open navigation"
                aria-expanded={isMenuOpen}
                aria-controls={drawerId}
                onClick={() => setIsMenuOpen((v) => !v)}
              >
                <span className={`burger ${isMenuOpen ? "burger-open" : ""}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        <div id={drawerId} className={`nav-drawer ${isMenuOpen ? "nav-drawer-open" : ""}`}>
          <div className="nav-drawer-inner">
            <div className="nav-list">
              <nav aria-label="Primary navigation (mobile)" className="grid gap-2">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `nav-item-mobile ${isActive ? "nav-item-mobile-active" : ""}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/problem"
                  className={({ isActive }) =>
                    `nav-item-mobile ${isActive ? "nav-item-mobile-active" : ""}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Problem
                </NavLink>

                <NavLink
                  to="/task"
                  className={({ isActive }) =>
                    `nav-item-mobile ${isActive ? "nav-item-mobile-active" : ""}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  The Task
                </NavLink>

                <NavLink
                  to="/ai-usage-logs"
                  className={({ isActive }) =>
                    `nav-item-mobile ${isActive ? "nav-item-mobile-active" : ""}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  AI Usage Logs
                </NavLink>

                <NavLink
                  to="/hiring-report"
                  className={({ isActive }) =>
                    `nav-item-mobile ${isActive ? "nav-item-mobile-active" : ""}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Hiring Report
                </NavLink>

                <NavLink
                  to="/try-it"
                  className={({ isActive }) =>
                    `nav-item-mobile ${isActive ? "nav-item-mobile-active" : ""}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Try It
                </NavLink>
              </nav>

              <div className="nav-meta">
                <div className="text-xs text-neutral-500">Demo visits (local)</div>
                <div className="text-sm font-medium text-neutral-900 tabular-nums">{visitCount ?? "—"}</div>
              </div>

              <div className="pt-3">
                <div className="opacity-50 signal-line" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main" className="py-10 container-page">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-neutral-200">
        <div className="py-6 text-xs container-page text-neutral-600">
          CLEARCUT (DEMO) · Static demo · No accounts · No analytics · Local state only
        </div>
      </footer>
    </div>
  );
}
