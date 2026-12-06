import type { Metadata, NextPage } from 'next';
import type { FC } from 'react';
import Features, { type Feature } from '@/components/molecules/Features';
import Hero from '@/components/molecules/Hero';
import SectionHead from '@/components/molecules/SectionHead';
import {
  PiCheck,
  PiChartLine,
  PiDatabase,
  PiGithubLogo,
  PiLightning,
  PiListChecks,
  PiShieldCheck,
} from 'react-icons/pi';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/open.bank';
const APP = 'https://app.open.bank';

const BASE = process.env.NODE_ENV === 'production' ? '/open.bank' : '';

type TokKind = 'prompt' | 'cmd' | 'flag' | 'dim' | 'ok' | 'out';
interface Tok {
  t: string;
  c?: TokKind;
}

const TK: Record<TokKind, string> = {
  prompt: 'text-accent select-none',
  cmd: 'font-semibold text-sky-300',
  flag: 'text-amber-400',
  dim: 'text-base-content/50',
  ok: 'text-gray-200',
  out: 'text-gray-200',
};

const Terminal: FC<{ lines: Tok[][]; caption?: string }> = ({
  lines,
  caption,
}) => (
  <div className="mockup-code w-full text-left">
    {caption && (
      <div className="bg-neutral text-neutral-content/60 px-4 py-2 text-xs">
        {caption}
      </div>
    )}
    {lines.map((line, i) => {
      const prompt = line[0]?.c === 'prompt' ? line[0].t.trim() : null;
      const tokens = prompt ? line.slice(1) : line;
      return (
        <pre key={i} {...(prompt ? { 'data-prefix': prompt } : {})}>
          <code>
            {tokens.map((tok, j) => (
              <span key={j} className={TK[tok.c ?? 'ok']}>
                {tok.t}
              </span>
            ))}
          </code>
        </pre>
      );
    })}
  </div>
);

const FEATURES: Feature[] = [
  {
    title: 'Instant transfers',
    body: 'Send money to any Open Bank account by ID. The saga debits and credits atomically, so a transfer either completes fully or compensates cleanly.',
    icon: PiLightning,
  },
  {
    title: 'Bank-grade security',
    body: 'Argon2id password hashing, RS256 JWT sessions with rotating refresh tokens, and authorisation checks on every account-scoped request.',
    icon: PiShieldCheck,
  },
  {
    title: 'Real-time balances',
    body: 'Your balance and transaction history update the moment the saga confirms a movement — amounts are stored as integer cents, never floats.',
    icon: PiChartLine,
  },
  {
    title: 'Full audit trail',
    body: 'Every security-relevant event lands in an append-only audit log inside the owning service’s keyspace, correlated end to end.',
    icon: PiListChecks,
  },
  {
    title: 'Event-driven core',
    body: 'Go microservices over Kafka and Cassandra — an API gateway, Auth, Account, Transfer, and Transaction services, each owning its own keyspace.',
    icon: PiDatabase,
  },
  {
    title: 'Open source',
    body: 'The entire platform — Go microservices, React frontend, Cassandra, Kafka, Docker Compose, and Terraform — is on GitHub.',
    icon: PiGithubLogo,
  },
];

const SECURITY_POINTS = [
  'Passwords hashed with Argon2id; refresh tokens stored as SHA-256 hashes and rotated on every use',
  'Reuse of a revoked refresh token revokes the entire token family',
  'Balance mutations run only in Kafka consumers via Cassandra lightweight transactions — never in request handlers',
  'All mutating operations are idempotent via Idempotency-Key',
];

interface Step {
  num: string;
  title: string;
  body: string;
  snippet: string;
}

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Register',
    body: 'Open an account in minutes. Credentials are hashed with Argon2id and sessions run on rotating RS256 JWT refresh tokens.',
    snippet: 'app.open.bank/register',
  },
  {
    num: '02',
    title: 'Send',
    body: 'Enter a recipient account ID and amount. The Transfer Service orchestrates a saga over Kafka: debit and credit commands go to the Account Service.',
    snippet: 'POST /api/v1/transfers',
  },
  {
    num: '03',
    title: 'Settle',
    body: 'Cassandra lightweight transactions apply the balance changes atomically. Failures trigger compensation, and every step is idempotent.',
    snippet: 'balance updated · audit logged',
  },
];

const INSTALL_LINES: Tok[][] = [
  [
    { t: '$ ', c: 'prompt' },
    { t: 'git', c: 'cmd' },
    { t: ' clone https://github.com/hieudoanm/open.bank', c: 'dim' },
  ],
  [
    { t: '$ ', c: 'prompt' },
    { t: 'cd', c: 'cmd' },
    { t: ' open.bank', c: 'dim' },
  ],
  [
    { t: '$ ', c: 'prompt' },
    { t: 'cp', c: 'cmd' },
    { t: ' .env.example .env   ', c: 'dim' },
    { t: '# fill in JWT keys', c: 'dim' },
  ],
  [
    { t: '$ ', c: 'prompt' },
    { t: 'docker', c: 'cmd' },
    { t: ' compose ', c: 'dim' },
    { t: 'up', c: 'flag' },
    { t: ' --build', c: 'flag' },
  ],
  [
    { t: 'frontend', c: 'out' },
    { t: ' → :3000 · api gateway → :8080', c: 'dim' },
  ],
];

const Home: NextPage = () => (
  <main id="top">
    <Hero
      title="Instant transfers, no waiting."
      description="Open an account in minutes, watch your balance update the moment a transfer settles, and send money to any Open Bank account by ID — all behind bank-grade session security."
      primary={{
        label: 'Open an account',
        href: `${APP}/register`,
        external: true,
      }}
      secondary={{ label: 'See how it works', href: '#features' }}
      stats={[
        { value: 'saga', label: 'atomic transfers' },
        { value: 'cents', label: 'integer money only' },
        { value: '0', label: 'floats in balances' },
      ]}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
      <img
        src={`${BASE}/dashboard.png`}
        alt="Open Bank dashboard showing an account balance of $12,480.55 USD, recent transactions, and quick actions"
        width={1200}
        height={800}
        className="border-base-300 w-full rounded-2xl border shadow-xl"
      />
    </Hero>

    <Features
      title="Everything you need to move money"
      description="A focused set of features that make everyday banking effortless — no feature bloat, no hidden fees."
      features={FEATURES}
    />

    <section id="security" className="bg-base-200 scroll-mt-20 py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead
          title="Security is architectural, not bolted on"
          description="Open Bank denies by default: every protected endpoint validates a JWT, every account-scoped query is authorised against verified ownership, and cross-account access returns 404 rather than leaking existence."
        />
        <ul className="mx-auto flex max-w-2xl flex-col gap-3">
          {SECURITY_POINTS.map((point) => (
            <li
              key={point}
              className="text-base-content/60 flex items-start gap-3">
              <PiCheck className="text-primary mt-1 h-5 w-5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
        <img
          src={`${BASE}/transactions.png`}
          alt="Open Bank transaction history showing debit and credit entries with status badges"
          width={1200}
          height={800}
          loading="lazy"
          className="border-base-300 mx-auto mt-10 w-full max-w-4xl rounded-2xl border shadow-xl"
        />
      </div>
    </section>

    <section id="how-it-works" className="scroll-mt-20 py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead
          title="How it works"
          description="From signup to a settled transfer in three steps."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <article
              key={step.num}
              className="card border-base-300 bg-base-100 border p-6">
              <span className="text-primary mb-2 block font-mono text-sm font-semibold">
                {step.num}
              </span>
              <h3 className="text-base-content m-0 mb-2 text-lg leading-tight text-balance">
                {step.title}
              </h3>
              <p className="text-base-content/60 text-sm">{step.body}</p>
              <code className="bg-base-200 border-base-300 text-base-content/60 mt-4 block rounded-lg border px-3 py-2 font-mono text-xs break-all">
                {step.snippet}
              </code>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="install" className="bg-base-200 scroll-mt-20 py-20">
      <div className="mx-auto w-full max-w-3xl px-5 text-center">
        <SectionHead
          title="Run it locally"
          description="Copy .env.example to .env, fill in the JWT keys, and bring the whole stack up with Docker Compose — gateway, four Go services, Cassandra, Kafka, and the React frontend."
        />
        <Terminal lines={INSTALL_LINES} caption="Install" />
        <p className="text-base-content/60 mt-5 text-sm">
          Open Bank is a software demonstration — synthetic data, no real money.
          See the{' '}
          <a
            href={`${GITHUB}#readme`}
            target="_blank"
            rel="noreferrer"
            className="text-primary font-semibold">
            README
          </a>{' '}
          for the full stack overview.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`${APP}/register`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-lg">
            Get started
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-lg">
            Source on GitHub
          </a>
        </div>
      </div>
    </section>
  </main>
);

export default Home;
