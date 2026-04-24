import { useMemo, useState } from 'react';
import { SiteNavbar } from '../components/SiteNavbar';

type BillingMode = 'monthly' | 'annual';

interface TierFeature {
  label: string;
  included: boolean;
}

interface Tier {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  period: string;
  cta: string;
  highlighted?: boolean;
  outlineCta?: boolean;
  features: TierFeature[];
}

const TIERS: Tier[] = [
  {
    name: 'Free',
    monthlyPrice: 0,
    annualPrice: 0,
    period: '/month',
    cta: 'Get Started Free',
    outlineCta: true,
    features: [
      { label: '3 scans per day', included: true },
      { label: 'CSV input only', included: true },
      { label: 'Basic vulnerability report', included: true },
      { label: 'No URL scanning', included: false },
      { label: 'Community support', included: true },
    ],
  },
  {
    name: 'Pro',
    monthlyPrice: 19,
    annualPrice: 15,
    period: '/month',
    cta: 'Start Pro',
    highlighted: true,
    features: [
      { label: 'Unlimited scans', included: true },
      { label: 'CSV + URL input', included: true },
      { label: 'Full vulnerability report with severity scoring', included: true },
      { label: 'SSL/header/recon analysis', included: true },
      { label: 'Export results as PDF', included: true },
      { label: 'Email support', included: true },
    ],
  },
  {
    name: 'Team',
    monthlyPrice: 49,
    annualPrice: 39,
    period: '/month per workspace',
    cta: 'Start Team Trial',
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'Up to 10 team members', included: true },
      { label: 'Shared scan history & reports', included: true },
      { label: 'API access', included: true },
      { label: 'Priority support', included: true },
      { label: 'Custom scan profiles', included: true },
    ],
  },
];

export function PricingPage() {
  const [billingMode, setBillingMode] = useState<BillingMode>('monthly');
  const title = useMemo(
    () => (billingMode === 'annual' ? 'Choose your annual plan' : 'Choose your monthly plan'),
    [billingMode],
  );

  return (
    <div style={{ minHeight: '100vh', background: '#0b0f16', color: '#fff', paddingBottom: '80px' }}>
      <SiteNavbar />
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '140px 20px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(2rem, 6vw, 3.4rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>Pricing</h1>
          <p style={{ color: 'rgba(225,226,231,0.72)', marginTop: 10, marginBottom: 0 }}>{title}</p>
        </div>

        <BillingToggle billingMode={billingMode} onChange={setBillingMode} />

        <div className="pricing-grid" style={{ marginTop: 28 }}>
          {TIERS.map((tier) => (
            <PricingCard key={tier.name} billingMode={billingMode} tier={tier} />
          ))}
        </div>
      </main>
    </div>
  );
}

function BillingToggle({ billingMode, onChange }: { billingMode: BillingMode; onChange: (mode: BillingMode) => void }) {
  const isAnnual = billingMode === 'annual';
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          display: 'inline-flex',
          padding: 4,
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.12)',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <ToggleButton active={billingMode === 'monthly'} label="Monthly" onClick={() => onChange('monthly')} />
        <ToggleButton active={isAnnual} label="Annually" onClick={() => onChange('annual')} />
      </div>
      {isAnnual && (
        <span
          style={{
            marginLeft: 10,
            alignSelf: 'center',
            fontSize: 12,
            color: '#00e5ff',
            border: '1px solid rgba(0,229,255,0.35)',
            background: 'rgba(0,229,255,0.12)',
            borderRadius: 999,
            padding: '4px 10px',
          }}
        >
          Save 20%
        </span>
      )}
    </div>
  );
}

function ToggleButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        borderRadius: 999,
        border: 0,
        padding: '9px 16px',
        color: active ? '#0a1018' : 'rgba(255,255,255,0.78)',
        background: active ? '#a6e6ff' : 'transparent',
        fontWeight: 600,
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
}

function PricingCard({ tier, billingMode }: { tier: Tier; billingMode: BillingMode }) {
  const price = billingMode === 'annual' ? tier.annualPrice : tier.monthlyPrice;
  return (
    <article
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 560,
        background: 'rgba(255,255,255,0.04)',
        border: tier.highlighted ? '1px solid rgba(0,229,255,0.42)' : '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        backdropFilter: 'blur(20px)',
        padding: '22px 20px',
        transform: tier.highlighted ? 'scale(1.03)' : 'scale(1)',
        boxShadow: tier.highlighted ? '0 0 0 1px rgba(0,229,255,0.18), 0 22px 54px rgba(0,0,0,0.36)' : '0 18px 44px rgba(0,0,0,0.28)',
      }}
    >
      {tier.highlighted && (
        <span
          style={{
            position: 'absolute',
            top: -14,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 12,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#00e5ff',
            border: '1px solid rgba(0,229,255,0.45)',
            background: '#08161f',
            borderRadius: 999,
            padding: '5px 12px',
            fontWeight: 600,
          }}
        >
          Most Popular
        </span>
      )}

      <div style={{ fontSize: 24, fontWeight: 700, marginTop: tier.highlighted ? 8 : 0 }}>{tier.name}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 14 }}>
        <span style={{ fontSize: 42, fontWeight: 800 }}>${price}</span>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.62)' }}>{tier.period}</span>
      </div>

      <div style={{ marginTop: 18, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {tier.features.map((feature) => (
          <div
            key={feature.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '11px 0',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              color: feature.included ? 'rgba(227,233,241,0.92)' : 'rgba(148,158,175,0.62)',
            }}
          >
            <span style={{ width: 16, textAlign: 'center', color: feature.included ? '#00e5ff' : '#7a8598' }}>
              {feature.included ? '✓' : '🔒'}
            </span>
            <span style={{ fontSize: 14, lineHeight: 1.45 }}>{feature.label}</span>
          </div>
        ))}
      </div>

      <a
        href="/login"
        style={{
          marginTop: 'auto',
          textDecoration: 'none',
          textAlign: 'center',
          borderRadius: 12,
          padding: '12px 14px',
          fontSize: 14,
          fontWeight: 700,
          border: tier.outlineCta ? '1px solid rgba(255,255,255,0.35)' : '1px solid rgba(0,229,255,0.4)',
          background: tier.highlighted ? 'linear-gradient(135deg, rgba(0,229,255,0.95), rgba(86,141,255,0.86))' : tier.outlineCta ? 'transparent' : 'rgba(255,255,255,0.07)',
          color: tier.highlighted ? '#02131c' : '#fff',
          boxShadow: tier.highlighted ? '0 0 22px rgba(0,229,255,0.28)' : 'none',
        }}
      >
        {tier.cta}
      </a>
    </article>
  );
}
