import React, { useMemo } from 'react';
import { useDealflow } from '../../context/DealflowContext';
import { Target, TrendingUp, Sparkles, ShieldCheck, DollarSign, Activity } from 'lucide-react';
import { AnimatedNumber } from '../ui/AnimatedNumber';

const fmtM = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(2)}B` : `$${n.toFixed(1)}M`);

const spark = (seed: number, n = 14) => {
  const out: number[] = [];
  let v = 0.45;
  for (let i = 0; i < n; i++) {
    const r = Math.sin(seed * 9.13 + i * 1.71) * 0.5 + 0.5;
    v = Math.min(1, Math.max(0.15, v + (r - 0.42) * 0.28));
    out.push(v);
  }
  return out;
};

export const MetricRibbon: React.FC = () => {
  const { targets, acquirer } = useDealflow();

  const m = useMemo(() => {
    const totalEv = targets.reduce((a, t) => a + t.valuation.targetEnterpriseValue, 0);
    const rev = acquirer.annualRevenueM || 0;
    const ebitda = (rev * (acquirer.ebitdaMargin || 0)) / 100;
    const powder = (acquirer.cashAndEquivalentsM || 0) + (acquirer.creditFacilityAvailableM || 0);
    const maxDebt = ebitda * (acquirer.maxLeverageMultiple || 3.5);
    const mandateCount = targets.filter((t) => acquirer.targetSectors.includes(t.sector)).length;
    return { rev, ebitda, powder, maxDebt, totalEv, mandateCount };
  }, [targets, acquirer]);

  const tiles = [
    { label: `${acquirer.name} Revenue`, value: m.rev, fmt: fmtM, sub: `$${m.ebitda.toFixed(0)}M EBITDA (${acquirer.ebitdaMargin}% margin)`, icon: DollarSign, color: 'var(--accent)', rgb: 'var(--accent-rgb)' },
    { label: 'Deployable firepower', value: m.powder, fmt: fmtM, sub: `$${acquirer.cashAndEquivalentsM}M cash + $${acquirer.creditFacilityAvailableM}M credit`, icon: TrendingUp, color: 'var(--emerald)', rgb: 'var(--emerald-rgb)' },
    { label: 'Max borrowing limit', value: m.maxDebt, fmt: fmtM, sub: `${acquirer.maxLeverageMultiple}x Debt / EBITDA covenant`, icon: ShieldCheck, color: 'var(--violet)', rgb: 'var(--violet-rgb)' },
    { label: 'Market capitalization', value: acquirer.marketCapM, fmt: fmtM, sub: `${(acquirer.marketCapM / (m.rev || 1)).toFixed(1)}x EV / Revenue baseline`, icon: Activity, color: 'var(--amber)', rgb: 'var(--amber-rgb)' },
    { label: 'Mandate focus matches', value: m.mandateCount, fmt: (n: number) => Math.round(n).toString(), suffix: 'targets', sub: `In ${acquirer.targetSectors.length} strategic sectors`, icon: Target, color: 'var(--accent)', rgb: 'var(--accent-rgb)' },
    { label: 'Target universe value', value: m.totalEv, fmt: fmtM, sub: `${targets.length} screened targets`, icon: Sparkles, color: 'var(--emerald)', rgb: 'var(--emerald-rgb)' },
  ];

  return (
    <div style={{ width: '100%' }}>
      <div className="kpi-grid">
        {tiles.map((t, i) => {
          const Icon = t.icon;
          return (
            <div key={t.label} className="glass-panel kpi">
              <div className="kpi__head">
                <span className="kpi__label">{t.label}</span>
                <span className="kpi__icon" style={{ color: t.color }}>
                  <Icon size={15} strokeWidth={2} />
                </span>
              </div>
              <div className="kpi__value">
                <AnimatedNumber value={t.value} format={t.fmt} duration={1.6 + i * 0.08} />
                {t.suffix && <small>{t.suffix}</small>}
              </div>
              <div className="kpi__spark" aria-hidden>
                {spark(i + 1).map((h, j, arr) => (
                  <i
                    key={j}
                    style={{
                      height: `${h * 100}%`,
                      background: j === arr.length - 1 ? t.color : `rgba(${t.rgb}, ${0.12 + (j / arr.length) * 0.3})`,
                      animationDelay: `${300 + i * 60 + j * 25}ms`,
                    }}
                  />
                ))}
              </div>
              <div className="kpi__sub">{t.sub}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
