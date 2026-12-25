import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { FormattedMessage } from "react-intl";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-page to-card text-ink">
      <NavBar />

      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <div className="mb-6 rounded-full border border-ink/10 bg-ink/5 px-4 py-2 text-sm text-soft backdrop-blur">
            <FormattedMessage id="landing.heroBadge" />
          </div>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            <FormattedMessage id="landing.heroTitleLine1" />
            <span className="block bg-linear-to-r from-ink via-soft to-faint bg-clip-text text-transparent">
              <FormattedMessage id="landing.heroTitleLine2" />
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            <FormattedMessage id="landing.heroDescription" />
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              className="rounded-xl bg-ink px-7 py-3.5 font-semibold text-page shadow-lg transition hover:-translate-y-0.5 hover:bg-ink/90"
              onClick={() => navigate("/signup")}
            >
              <FormattedMessage id="landing.primaryCta" />
            </button>
          </div>

          <p className="mt-8 text-sm text-faint">
            <FormattedMessage id="landing.footerNote" />
          </p>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
