import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Radar,
  PieChart,
  Newspaper,
  Target as TargetIcon,
  Scale,
  Building2,
  SlidersHorizontal,
  DollarSign,
  TrendingUp,
  Layers,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';
import { useDealflow } from '../../context/DealflowContext';
import { TargetCard } from '../screener/TargetCard';
import { MetricRibbon } from '../layout/MetricRibbon';
import { LegalDocumentationSection } from './LegalDocumentationSection';
import { formatCurrency } from '../../utils/financialFormulas';
import { AnimatedNumber } from '../ui/AnimatedNumber';
import { PageContainer, Panel, Dot } from '../ui/primitives';

const SIGNALS = [
  { tone: 'var(--emerald)', tag: 'Valuation', title: 'Cybersecurity multiples holding firm at 8.9x - 12.6x EV/ARR', body: 'Supports disciplined entry multiples across autonomous identity and endpoint security.', time: '2h ago' },
  { tone: 'var(--accent)', tag: 'Regulatory', title: 'HSR 2026 merger clearance thresholds updated', body: 'Transactions below $126.9M qualify for expedited non-review under DOJ guidelines.', time: 'Yesterday' },
  { tone: 'var(--violet)', tag: 'Capital Markets', title: 'Revolving credit margins compress 35 bps for top acquirers', body: 'Lowers debt service burden for debt-funded platform roll-ups.', time: '2d ago' },
  { tone: 'var(--amber)', tag: 'Synergies', title: 'Enterprise cloud optimization yields 25%+ hosting savings', body: 'Infrastructure consolidation provides reliable cost synergy realization.', time: '3d ago' },
];

const SECTOR_COLORS = ['#7c87ff', '#b48cff', '#5eead4', '#60a5fa', '#fbbf24', '#34d399', '#8d93a5', '#f472b6'];

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

export const DealOverviewDashboard: React.FC = () => {
  const { targets, acquirer, setCurrentView, setSelectedTarget, setIsAcquirerModalOpen } = useDealflow();

  const rev = acquirer.annualRevenueM || 0;
  const ebitda = (rev * (acquirer.ebitdaMargin || 0)) / 100;
  const opex = Math.max(0, rev - ebitda);
  const cash = acquirer.cashAndEquivalentsM || 0;
  const credit = acquirer.creditFacilityAvailableM || 0;
  const powder = cash + credit;
  const maxLeverage = acquirer.maxLeverageMultiple || 3.5;
  const maxDebt = ebitda * maxLeverage;
  const remainingDebtHeadroom = Math.max(0, maxDebt - credit);
  const marketCap = acquirer.marketCapM || 0;
  const impliedEvMultiple = marketCap > 0 && rev > 0 ? marketCap / rev : 0;

  const cashAffordableTargets = useMemo(() => targets.filter((t) => t.valuation.targetEnterpriseValue <= cash), [targets, cash]);
  const powderAffordableTargets = useMemo(() => targets.filter((t) => t.valuation.targetEnterpriseValue <= powder), [targets, powder]);
  const mandateTargets = useMemo(() => targets.filter((t) => acquirer.targetSectors.includes(t.sector)), [targets, acquirer.targetSectors]);
  const mandateTargetsEv = useMemo(() => mandateTargets.reduce((s, t) => s + t.valuation.targetEnterpriseValue, 0), [mandateTargets]);

  const topFit = useMemo(() => [...targets].sort((a, b) => b.strategicFit.overallScore - a.strategicFit.overallScore).slice(0, 3), [targets]);

  const sectors = useMemo(() => {
    const map = new Map<string, { count: number; ev: number }>();
    targets.forEach((t) => {
      const cur = map.get(t.sector) ?? { count: 0, ev: 0 };
      map.set(t.sector, { count: cur.count + 1, ev: cur.ev + t.valuation.targetEnterpriseValue });
    });
    const total = [...map.values()].reduce((a, b) => a + b.ev, 0) || 1;
    return [...map.entries()].map(([name, v]) => ({
      name,
      ...v,
      pct: (v.ev / total) * 100,
      isMandate: acquirer.targetSectors.includes(name as any),
    })).sort((a, b) => b.ev - a.ev);
  }, [targets, acquirer.targetSectors]);

  const hasDistinctCustomCode =
    acquirer.shortCode &&
    acquirer.shortCode.toUpperCase() !== acquirer.name.toUpperCase() &&
    !(acquirer.name !== 'Apex Strategic Enterprise Group' && acquirer.shortCode === 'APEX');

  return (
    <PageContainer wide>
      <section className="page-hero" style={{ marginTop: 8, marginBottom: 20 }}>
        <div className="page-hero__orb" />
        <div className="page-hero__rings desktop-only" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 32, alignItems: 'end' }} className="hero-grid">
          <div style={{ maxWidth: 820 }}>
            <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <span style={{ color: 'var(--text-muted)' }}>{greeting()}</span>
              <span style={{ color: 'var(--border-subtle)' }}>•</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 600 }}>
                Active Buy-Side Acquirer:
              </span>
              <button
                type="button"
                onClick={() => setIsAcquirerModalOpen(true)}
                className="chip-interactive"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '4px 11px',
                  borderRadius: 999,
                  background: 'rgba(99, 102, 241, 0.14)',
                  border: '1px solid rgba(99, 102, 241, 0.35)',
                  color: '#c7d2fe',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                title="Click to switch or customize the Acquirer / Buy-side mandate"
              >
                <Building2 size={13} style={{ color: 'var(--accent)' }} />
                <span>{acquirer.name}</span>
                {hasDistinctCustomCode && (
                  <span style={{ padding: '1px 5px', borderRadius: 4, background: 'rgba(99, 102, 241, 0.28)', fontSize: '0.68rem', color: '#fff' }}>
                    {acquirer.shortCode}
                  </span>
                )}
                <SlidersHorizontal size={12} style={{ opacity: 0.7 }} />
              </button>
            </div>
            <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', fontWeight: 650, letterSpacing: '-0.04em', lineHeight: 1.1 }}>
              Your acquisition mandate, <span className="serif-accent text-gradient" style={{ fontSize: '1.08em' }}>at a glance</span>
            </h1>
            <p style={{ fontSize: '0.98rem', color: 'var(--text-soft)', lineHeight: 1.65, marginTop: 14, maxWidth: 700 }}>
              {acquirer.strategicMandate}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
              <motion.span
                className="chip"
                style={{ cursor: 'default', height: 28, fontSize: '0.78rem' }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <Dot color="var(--emerald)" /> Max Leverage {acquirer.maxLeverageMultiple}x Debt/EBITDA
              </motion.span>
              <motion.span
                className="chip"
                style={{ cursor: 'default', height: 28, fontSize: '0.78rem' }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.4 }}
              >
                <Dot color="var(--accent)" /> EBITDA Margin {acquirer.ebitdaMargin}%
              </motion.span>
              {acquirer.targetSectors.slice(0, 3).map((c, i) => (
                <motion.span
                  key={c}
                  className="chip"
                  style={{ cursor: 'default', height: 28, fontSize: '0.78rem' }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32 + i * 0.06, duration: 0.4 }}
                >
                  <Dot color="var(--violet)" /> {c}
                </motion.span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => setCurrentView('screener')}>
                <Radar size={15} /> Screen targets <ArrowRight size={15} />
              </button>
              <button className="btn btn-secondary" onClick={() => setIsAcquirerModalOpen(true)}>
                <SlidersHorizontal size={15} /> Edit balance sheet &amp; mandate
              </button>
              <a href="#legal-documentation-section" className="btn btn-ghost" id="link-jump-legal-vault">
                <Scale size={15} /> Legal vault
              </a>
            </div>
          </div>

          <div className="surface-inset hero-powder" style={{ padding: '20px 22px', minWidth: 290, background: 'rgba(var(--base-rgb), 0.55)', backdropFilter: 'blur(12px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="stat__label" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Deployable capital</div>
              <button
                type="button"
                onClick={() => setIsAcquirerModalOpen(true)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--accent)',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: 0,
                }}
                title="Edit Acquirer Balance Sheet & Firepower"
              >
                <SlidersHorizontal size={11} /> Switch / Edit
              </button>
            </div>
            <div className="font-mono" style={{ fontSize: '2.1rem', fontWeight: 600, color: '#fff', letterSpacing: '-0.05em', margin: '4px 0 14px' }}>
              <AnimatedNumber value={powder} format={(n) => `$${Math.round(n).toLocaleString()}M`} />
            </div>
            <div style={{ display: 'flex', height: 6, borderRadius: 6, overflow: 'hidden', gap: 2 }}>
              <div className="bar-grow" style={{ flex: cash, background: 'var(--emerald)', borderRadius: 6 }} />
              <div className="bar-grow" style={{ flex: credit, background: 'var(--accent)', borderRadius: 6, animationDelay: '0.15s' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 10, gap: 16 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Dot color="var(--emerald)" /> Cash ${cash.toLocaleString()}M</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Dot color="var(--accent)" /> Credit ${credit.toLocaleString()}M</span>
            </div>
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                <span>Max Debt Borrowing Capacity</span>
                <span className="font-mono" style={{ color: '#fff' }}>${maxDebt.toFixed(0)}M</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-subtle)', marginTop: 4 }}>
                <span>Covenant Headroom</span>
                <span className="font-mono" style={{ color: '#10b981' }}>+${remainingDebtHeadroom.toFixed(0)}M</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MetricRibbon />

      <div className="dash-grid" style={{ marginTop: 20 }}>
        <Panel
          title="Capital Stack & Liquidity Architecture"
          subtitle={`Balance sheet firepower for ${acquirer.name} · $${powder.toLocaleString()}M deployable`}
          icon={<DollarSign size={16} />}
          actions={
            <button className="btn btn-ghost btn-sm" onClick={() => setIsAcquirerModalOpen(true)}>
              <SlidersHorizontal size={13} /> Edit capital stack
            </button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                <span>Liquidity Stack Composition</span>
                <span className="font-mono" style={{ color: '#fff' }}>${powder.toLocaleString()}M total</span>
              </div>
              <div style={{ display: 'flex', height: 10, borderRadius: 6, overflow: 'hidden', gap: 2, background: 'rgba(255,255,255,0.05)' }}>
                <div style={{ width: `${Math.round((cash / (powder || 1)) * 100)}%`, background: 'var(--emerald)', borderRadius: 4 }} title={`Cash: $${cash}M (${Math.round((cash / (powder || 1)) * 100)}%)`} />
                <div style={{ width: `${Math.round((credit / (powder || 1)) * 100)}%`, background: 'var(--accent)', borderRadius: 4 }} title={`Credit: $${credit}M (${Math.round((credit / (powder || 1)) * 100)}%)`} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 4 }}>
              <div style={{ padding: '10px 12px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Cash &amp; Equivalents</div>
                <div className="font-mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginTop: 2 }}>${cash.toLocaleString()}M</div>
                <div style={{ fontSize: '0.7rem', color: '#10b981', marginTop: 2 }}>{Math.round((cash / (powder || 1)) * 100)}% of immediate powder</div>
              </div>

              <div style={{ padding: '10px 12px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Committed Credit Line</div>
                <div className="font-mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginTop: 2 }}>${credit.toLocaleString()}M</div>
                <div style={{ fontSize: '0.7rem', color: '#818cf8', marginTop: 2 }}>{Math.round((credit / (powder || 1)) * 100)}% of immediate powder</div>
              </div>
            </div>

            <div style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Maximum Leverage Ceiling</span>
                <span className="font-mono" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent)' }}>{maxLeverage}x Debt / EBITDA (${maxDebt.toFixed(0)}M max)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Remaining Debt Headroom</span>
                <span className="font-mono" style={{ fontSize: '0.85rem', fontWeight: 700, color: remainingDebtHeadroom > 0 ? '#10b981' : '#f43f5e' }}>
                  ${remainingDebtHeadroom.toFixed(0)}M available
                </span>
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          title="Operating Profitability & Valuation"
          subtitle={`P&L structure for ${acquirer.name} · ${acquirer.ebitdaMargin}% operating margin`}
          icon={<TrendingUp size={16} />}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                <span>Annual Revenue P&amp;L Allocation</span>
                <span className="font-mono" style={{ color: '#fff' }}>${rev.toLocaleString()}M Revenue</span>
              </div>
              <div style={{ display: 'flex', height: 10, borderRadius: 6, overflow: 'hidden', gap: 2, background: 'rgba(255,255,255,0.05)' }}>
                <div style={{ width: `${Math.round((opex / (rev || 1)) * 100)}%`, background: 'rgba(255,255,255,0.2)', borderRadius: 4 }} title={`Operating Expenses: $${opex.toFixed(0)}M`} />
                <div style={{ width: `${Math.round((ebitda / (rev || 1)) * 100)}%`, background: 'var(--accent)', borderRadius: 4 }} title={`EBITDA: $${ebitda.toFixed(0)}M`} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 4 }}>
              <div style={{ padding: '10px 12px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-subtle)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Annual Revenue</div>
                <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginTop: 2 }}>${rev.toLocaleString()}M</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', marginTop: 2 }}>Top-line base</div>
              </div>

              <div style={{ padding: '10px 12px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.25)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Operating EBITDA</div>
                <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)', marginTop: 2 }}>${ebitda.toFixed(0)}M</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--accent)', marginTop: 2 }}>{acquirer.ebitdaMargin}% margin</div>
              </div>

              <div style={{ padding: '10px 12px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-subtle)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Market Cap</div>
                <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginTop: 2 }}>${marketCap.toLocaleString()}M</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', marginTop: 2 }}>{impliedEvMultiple.toFixed(1)}x multiple</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Operating Cost Base (COGS + R&amp;D + SG&amp;A):</span>
              <span className="font-mono" style={{ fontSize: '0.82rem', color: '#fff' }}>${opex.toFixed(0)}M / yr</span>
            </div>
          </div>
        </Panel>
      </div>

      <div className="dash-grid" style={{ marginTop: 20 }}>
        <Panel
          title="M&A Purchasing Capacity vs. Targets"
          subtitle={`Evaluated against $${powder.toLocaleString()}M deployable acquisition firepower`}
          icon={<Layers size={16} />}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ padding: '14px 16px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 650, color: '#fff' }}>Directly Acquirable Without External Equity:</span>
                <span className="font-mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#10b981' }}>
                  {powderAffordableTargets.length} of {targets.length} companies
                </span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {powderAffordableTargets.length} target companies in the universe have enterprise values under your ${powder.toLocaleString()}M cash + credit limit.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 6 }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-soft)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Dot color="var(--emerald)" /> 100% Cash-Fundable (&le; ${cash.toLocaleString()}M)
                </span>
                <span className="font-mono" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>
                  {cashAffordableTargets.length} targets
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 6 }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-soft)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Dot color="var(--accent)" /> Cash + Credit Facility (&le; ${powder.toLocaleString()}M)
                </span>
                <span className="font-mono" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>
                  {powderAffordableTargets.length} targets
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 6 }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-soft)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Dot color="var(--violet)" /> Large-Scale Platform (&gt; ${powder.toLocaleString()}M)
                </span>
                <span className="font-mono" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>
                  {targets.length - powderAffordableTargets.length} targets (Requires equity syndicate)
                </span>
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          title="Mandate Sector Alignment"
          subtitle={`${mandateTargets.length} companies match ${acquirer.name}'s active sectors`}
          icon={<PieChart size={16} />}
          actions={
            <button className="btn btn-ghost btn-sm" onClick={() => setCurrentView('screener')}>
              Screen mandate <ArrowRight size={14} />
            </button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="alloc-bar">
              {sectors.map((s, i) => (
                <motion.span
                  key={s.name}
                  title={`${s.name} · ${s.pct.toFixed(0)}%`}
                  style={{ background: s.isMandate ? SECTOR_COLORS[i % SECTOR_COLORS.length] : 'rgba(255,255,255,0.1)' }}
                  initial={{ flexGrow: 0 }}
                  whileInView={{ flexGrow: s.pct }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 6, maxHeight: 180, overflowY: 'auto' }}>
              {sectors.map((s, i) => (
                <div key={s.name} className="alloc-row" style={{ opacity: s.isMandate ? 1 : 0.45 }}>
                  <Dot color={s.isMandate ? SECTOR_COLORS[i % SECTOR_COLORS.length] : 'var(--text-subtle)'} />
                  <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.82rem' }}>
                    {s.name} {s.isMandate && <span style={{ fontSize: '0.68rem', color: 'var(--accent)', fontWeight: 600 }}>(Mandate)</span>}
                  </span>
                  <span className="font-mono" style={{ color: 'var(--text-subtle)', width: 28, textAlign: 'right', fontSize: '0.78rem' }}>{s.count}</span>
                  <span className="font-mono" style={{ color: 'var(--text-muted)', width: 68, textAlign: 'right', fontSize: '0.78rem' }}>{formatCurrency(s.ev)}</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>

      <div style={{ marginTop: 20 }}>
        <Panel
          title="Market signals &amp; Intelligence"
          subtitle="Events relevant to your target universe"
          icon={<Newspaper size={16} />}
          actions={
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              <span className="live-dot" /> Live
            </span>
          }
        >
          <div className="timeline">
            {SIGNALS.map((s) => (
              <div key={s.title} className="timeline__item lift-row" data-reveal-item>
                <span className="timeline__dot" style={{ background: s.tone, boxShadow: `0 0 0 4px color-mix(in srgb, ${s.tone} 18%, transparent)` }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: '0.72rem', color: s.tone, fontWeight: 600 }}>{s.tag}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)' }}>{s.time}</span>
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 550, color: '#fff', marginTop: 3 }}>{s.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{s.body}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div style={{ marginTop: 36 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
          <div>
            <div className="eyebrow">Recommended Targets</div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 650 }}>Highest strategic fit for {acquirer.name}</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>Ranked by thesis fit, technology alignment and synergy potential.</p>
          </div>
          <button onClick={() => setCurrentView('screener')} className="btn btn-secondary btn-sm" id="btn-view-all-screener">
            <TargetIcon size={14} /> View all {targets.length} <ArrowRight size={14} />
          </button>
        </div>
        <div className="card-grid">
          {topFit.map((t) => (
            <TargetCard key={t.id} target={t} />
          ))}
        </div>
      </div>

      <LegalDocumentationSection />
    </PageContainer>
  );
};
