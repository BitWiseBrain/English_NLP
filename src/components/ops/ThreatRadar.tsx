import type { BattleBriefing } from '../../lib/ops-types';

export default function ThreatRadar({ briefing }: { briefing: BattleBriefing | null }) {
  if (!briefing?.hot_zones?.length) {
    return <div className="empty-panel !min-h-[360px]">The radar will light up once the battle starts.</div>;
  }

  const hotZones = briefing.hot_zones.slice(0, 6);

  return (
    <section>
      <div className="section-heading-row">
        <div>
          <div className="ops-display text-[0.62rem] text-secondary/70">Judge Visual 01</div>
          <h2 className="panel-title">Threat Radar</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{briefing.headline}</p>
        </div>
        <div className="status-pill status-pill-live">{briefing.last_updated_step === 0 ? 'READY' : `STEP ${briefing.last_updated_step}`}</div>
      </div>

      <div className="mt-3">
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <PressureCell label="Red Pressure" tone="#ff335f" value={briefing.attack_pressure.red} />
            <PressureCell label="Blue Pressure" tone="#14d1ff" value={briefing.attack_pressure.blue} />
            <PressureCell label="Building Calm" tone="#00ff88" value={briefing.attack_pressure.neutral} />
          </div>

          <div className="space-y-3">
            {hotZones.map((zone) => (
              <div className="feed-item feed-item-info" key={zone.host_id}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="ops-label text-[0.52rem]">{zone.zone}</div>
                    <div className="mt-1 text-xs text-white" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{zone.label}</div>
                  </div>
                  <div className="ops-data text-base" style={{ color: zone.color }}>{zone.risk_percent}%</div>
                </div>
                <div className="meter-track mt-3 h-2">
                  <div className="meter-fill" style={{ width: `${zone.risk_percent}%`, background: `linear-gradient(90deg, ${zone.color}44, ${zone.color})` }} />
                </div>
                <p className="mt-2 text-xs text-[var(--text-secondary)]" style={{ overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{zone.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PressureCell({ label, tone, value }: { label: string; tone: string; value: number }) {
  return (
    <div className="ops-card p-4">
      <div className="ops-label text-[0.52rem]">{label}</div>
      <div className="ops-data mt-3 text-3xl" style={{ color: tone }}>{Math.round(value * 100)}%</div>
      <div className="meter-track mt-3 h-2">
        <div className="meter-fill" style={{ width: `${Math.round(value * 100)}%`, background: `linear-gradient(90deg, ${tone}55, ${tone})` }} />
      </div>
    </div>
  );
}
