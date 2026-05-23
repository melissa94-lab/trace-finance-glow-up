import React, { useEffect, useState } from 'react';

const months = [
  { name: 'Juni', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'Juli', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'August', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'September', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'Oktober', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'November', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'Dezember', year: '2026', tierarzt: 150, klarna: 100 },
  { name: 'Januar', year: '2027', tierarzt: 150, klarna: 75 },
  { name: 'Februar', year: '2027', tierarzt: 250, klarna: 0 },
  { name: 'Maerz', year: '2027', tierarzt: 250, klarna: 0 },
  { name: 'April', year: '2027', tierarzt: 250, klarna: 0 },
  { name: 'Mai', year: '2027', tierarzt: 250, klarna: 0 },
];

export default function App() {
  const [checked, setChecked] = useState(() => {
    const saved = localStorage.getItem('traceChecked');
    return saved
      ? JSON.parse(saved)
      : months.map(() => ({ tierarzt: false, klarna: false }));
  });

  const [modelExtras, setModelExtras] = useState(() => {
    const saved = localStorage.getItem('traceModelExtras');
    return saved ? JSON.parse(saved) : months.map(() => '');
  });

  useEffect(() => {
    localStorage.setItem('traceChecked', JSON.stringify(checked));
    localStorage.setItem('traceModelExtras', JSON.stringify(modelExtras));
  }, [checked, modelExtras]);

  const modelTierarztPaid = modelExtras.reduce(
    (sum, value) => sum + (Number(value) || 0) / 2,
    0
  );
  const tierarztBasePaid = checked.reduce(
    (sum, item, i) => sum + (item.tierarzt ? months[i].tierarzt : 0),
    0
  );
  const tierarztPaid = Math.min(tierarztBasePaid + modelTierarztPaid, 2500);
  const klarnaPaid = checked.reduce(
    (sum, item, i) => sum + (item.klarna ? months[i].klarna : 0),
    0
  );

  const tierarztPercent = Math.min((tierarztPaid / 2500) * 100, 100);
  const klarnaPercent = Math.min((klarnaPaid / 775) * 100, 100);
  const cosmeticProgress = Math.min(
    ((tierarztPaid + klarnaPaid) / 3275) * 100,
    100
  );

  function toggle(index, type) {
    const updated = checked.map((item) => ({ ...item }));
    updated[index][type] = !updated[index][type];
    setChecked(updated);
  }

  function updateModelExtra(index, value) {
    const updated = [...modelExtras];
    updated[index] = value;
    setModelExtras(updated);
  }

  function resetProgress() {
    if (!window.confirm('Moechtest du wirklich alles zuruecksetzen?')) return;
    setChecked(months.map(() => ({ tierarzt: false, klarna: false })));
    setModelExtras(months.map(() => ''));
    localStorage.removeItem('traceChecked');
    localStorage.removeItem('traceModelExtras');
  }

  return (
    <main className="app">
      <style>{css}</style>

      <section className="hero">
        <div>
          <h1>
            <span>Trace</span> Finance Glow-Up
          </h1>
          <p>Jeder Monat bringt dich weiter Richtung Freiheit & Belohnung 💜</p>
        </div>
        <div className="periodCard">
          <div className="roundIcon">📅</div>
          <div>
            <strong>Zeitraum</strong>
            <p>01.06.2026 – 31.05.2027</p>
            <span>12 Monate Plan</span>
          </div>
          <button onClick={resetProgress}>Reset</button>
        </div>
      </section>

      <section className="goals">
        <GoalCard
          title="Tierarzt"
          target="2.500 €"
          amount={`${tierarztPaid.toFixed(0)} €`}
          percent={tierarztPercent}
          color="#ec4899"
          icon="🐾"
        />
        <GoalCard
          title="Klarna"
          target="775 €"
          amount={`${klarnaPaid.toFixed(0)} €`}
          percent={klarnaPercent}
          color="#8b5cf6"
          icon="K."
        />
        <GoalCard
          title="Amazon"
          target="175 €"
          amount="175 €"
          percent={100}
          color="#22c55e"
          icon="a"
          done
        />

        <article className="rewardCard">
          <div className="rewardHead">
            <div className="roundIcon">🎁</div>
            <div>
              <h2>Kosmetikset</h2>
              <p>Ziel: 500 €</p>
            </div>
          </div>
          <div
            className="circle"
            style={{
              background: `conic-gradient(#ec4899 ${cosmeticProgress}%, #e5e7eb ${cosmeticProgress}% 100%)`,
            }}
          >
            <div className="circleInner">
              <strong>{cosmeticProgress.toFixed(1)}%</strong>
              <span>Ziel erreicht</span>
            </div>
          </div>
        </article>
      </section>

      <section className="tracker">
        <div className="trackerTitle">
          <div className="roundIcon">📅</div>
          <div>
            <h2>Dein Monats-Tracker</h2>
            <p>Hake ab, wenn du im Monat gezahlt hast.</p>
          </div>
        </div>

        <div className="monthGrid">
          {months.map((month, i) => (
            <article className="monthCard" key={`${month.name}-${month.year}`}>
              <h3>{month.name}</h3>
              <p>{month.year}</p>

              <label className="checkRow">
                <input
                  type="checkbox"
                  checked={checked[i].tierarzt}
                  onChange={() => toggle(i, 'tierarzt')}
                />
                <span>Tierarzt {month.tierarzt} €</span>
              </label>

              {month.klarna > 0 && (
                <label className="checkRow violet">
                  <input
                    type="checkbox"
                    checked={checked[i].klarna}
                    onChange={() => toggle(i, 'klarna')}
                  />
                  <span>Klarna {month.klarna} €</span>
                </label>
              )}

              <label className="modelField">
                <span>Model</span>
                <input
                  type="number"
                  min="0"
                  value={modelExtras[i]}
                  onChange={(e) => updateModelExtra(i, e.target.value)}
                  placeholder="0 €"
                />
                <small>50% zu Tierarzt + Kosmetik</small>
              </label>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function GoalCard({ title, target, amount, percent, color, icon, done }) {
  return (
    <article className="goalCard">
      <div className="goalHead">
        <div className="goalIcon" style={{ color }}>
          {icon}
        </div>
        <div>
          <h2 className={done ? 'orange' : ''}>{title}</h2>
          <p>Ziel: {target}</p>
        </div>
      </div>
      <div className="goalAmount" style={{ color: done ? '#22c55e' : color }}>
        {amount}
      </div>
      <div className="goalPercent">
        <strong>{percent.toFixed(1)}%</strong> Ziel erreicht {done ? '✅' : ''}
      </div>
      <div className="track">
        <div
          className="fill"
          style={{ width: `${percent}%`, background: color }}
        />
      </div>
    </article>
  );
}

const css = `
*{box-sizing:border-box}body{margin:0;background:#fcf8fb;color:#121226;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}.app{min-height:100vh;padding:34px;background:radial-gradient(circle at top left,rgba(236,72,153,.08),transparent 35%),radial-gradient(circle at top right,rgba(139,92,246,.08),transparent 30%),#fcf8fb}.hero{display:flex;justify-content:space-between;gap:28px;align-items:flex-start;margin-bottom:38px}.hero h1{margin:0;font-size:clamp(42px,5vw,74px);line-height:.95;letter-spacing:-2px;font-weight:800;color:#111827}.hero h1 span{color:#9d77d9;font-weight:300;font-style:italic}.hero p{margin:18px 0 0;font-size:clamp(18px,2vw,24px);color:#4b5563}.periodCard{min-width:340px;display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:16px;background:rgba(255,255,255,.88);border:1px solid #ece4f3;border-radius:28px;padding:22px;box-shadow:0 18px 45px rgba(31,41,55,.06)}.roundIcon,.goalIcon{width:54px;height:54px;display:grid;place-items:center;border-radius:50%;background:#f0e7ff;font-size:26px;font-weight:800}.periodCard strong{font-size:18px}.periodCard p{margin:4px 0;font-size:18px;color:#111827}.periodCard span{color:#7c3aed;font-weight:800}.periodCard button{border:1px solid #eadff2;background:#fff;color:#7c3aed;border-radius:999px;padding:9px 14px;cursor:pointer}.goals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-bottom:38px}.goalCard,.rewardCard,.monthCard{background:rgba(255,255,255,.92);border:1px solid #f1eaf7;border-radius:30px;box-shadow:0 18px 45px rgba(31,41,55,.055);transition:transform .22s ease,box-shadow .22s ease}.goalCard:hover,.rewardCard:hover,.monthCard:hover{transform:translateY(-4px);box-shadow:0 24px 60px rgba(31,41,55,.09)}.goalCard{padding:28px}.goalHead{display:flex;align-items:center;gap:18px}.goalIcon{background:#f7e8ff;font-size:28px}.goalHead h2,.rewardHead h2{margin:0 0 6px;font-size:28px}.orange{color:#f97316}.goalHead p,.rewardHead p{margin:0;color:#374151;font-size:17px}.goalAmount{margin-top:34px;font-size:38px;font-weight:900}.goalPercent{margin-top:8px;font-size:17px;color:#374151}.goalPercent strong{color:#111827}.track{height:15px;background:#e5e7eb;border-radius:999px;overflow:hidden;margin-top:22px}.fill{height:100%;border-radius:999px;transition:width .65s ease}.rewardCard{padding:26px;background:linear-gradient(145deg,rgba(250,243,255,.96),rgba(255,255,255,.9));display:flex;flex-direction:column;align-items:center}.rewardHead{width:100%;display:flex;align-items:center;gap:16px;margin-bottom:18px}.rewardHead h2{color:#6d28d9}.circle{width:218px;height:218px;border-radius:50%;padding:16px;transition:background .65s ease}.circleInner{width:100%;height:100%;border-radius:50%;background:#faf3ff;display:flex;flex-direction:column;align-items:center;justify-content:center}.circleInner strong{font-size:36px;line-height:1;color:#ec4899}.circleInner span{margin-top:14px;font-size:17px;color:#374151}.tracker{margin-top:22px}.trackerTitle{display:flex;align-items:center;gap:18px;margin-bottom:22px}.trackerTitle h2{margin:0;font-size:34px}.trackerTitle p{margin:4px 0 0;color:#4b5563;font-size:16px}.monthGrid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}.monthCard{padding:20px}.monthCard h3{text-align:center;font-size:20px;margin:0 0 2px}.monthCard>p{text-align:center;margin:0 0 18px;color:#4b5563}.checkRow{display:flex;align-items:center;gap:8px;margin:12px 0;color:#111827;font-size:14px}.checkRow input{width:17px;height:17px;accent-color:#ec4899}.checkRow.violet input{accent-color:#8b5cf6}.modelField{display:block;margin-top:14px}.modelField span{display:block;color:#6b7280;font-size:14px;margin-bottom:6px}.modelField input{width:100%;border:1px solid #eadff2;background:#fcf8fb;border-radius:16px;padding:10px 12px;outline:none}.modelField input:focus{border-color:#ec4899;box-shadow:0 0 0 3px rgba(236,72,153,.12)}.modelField small{display:block;margin-top:7px;color:#9ca3af;font-size:12px}@media(max-width:1200px){.goals{grid-template-columns:repeat(2,minmax(0,1fr))}.monthGrid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:760px){.app{padding:20px}.hero{flex-direction:column}.periodCard{min-width:0;width:100%;grid-template-columns:46px 1fr}.periodCard button{grid-column:1/-1}.goals,.monthGrid{grid-template-columns:1fr}.goalCard,.rewardCard,.monthCard{border-radius:24px}}
`;
