import React, { useEffect, useState } from 'react';
import './App.css';

type CheckState = {
  tierarzt: boolean;
  klarna: boolean;
};

type Month = {
  name: string;
  year: string;
  tierarzt: number;
  klarna: number;
};

const months: Month[] = [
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
  const [checked, setChecked] = useState<CheckState[]>(() => {
    const saved = localStorage.getItem('traceChecked');
    return saved ? JSON.parse(saved) : months.map(() => ({ tierarzt: false, klarna: false }));
  });

  const [modelExtras, setModelExtras] = useState<string[]>(() => {
    const saved = localStorage.getItem('traceModelExtras');
    return saved ? JSON.parse(saved) : months.map(() => '');
  });

  useEffect(() => {
    localStorage.setItem('traceChecked', JSON.stringify(checked));
    localStorage.setItem('traceModelExtras', JSON.stringify(modelExtras));
  }, [checked, modelExtras]);

  const modelTierarztPaid = modelExtras.reduce((sum, value) => {
    const numberValue = Number(value) || 0;
    return sum + numberValue / 2;
  }, 0);

  const tierarztBasePaid = checked.reduce((sum, month, i) => {
    return sum + (month.tierarzt ? months[i].tierarzt : 0);
  }, 0);

  const tierarztPaid = Math.min(tierarztBasePaid + modelTierarztPaid, 2500);

  const klarnaPaid = checked.reduce((sum, month, i) => {
    return sum + (month.klarna ? months[i].klarna : 0);
  }, 0);

  const tierarztPercent = Math.min((tierarztPaid / 2500) * 100, 100);
  const klarnaPercent = Math.min((klarnaPaid / 775) * 100, 100);
  const cosmeticProgress = Math.min(((tierarztPaid + klarnaPaid) / 3275) * 100, 100);

  function toggle(index: number, type: 'tierarzt' | 'klarna') {
    const updated = checked.map((item) => ({ ...item }));
    updated[index][type] = !updated[index][type];
    setChecked(updated);
  }

  function updateModelExtra(index: number, value: string) {
    const updated = [...modelExtras];
    updated[index] = value;
    setModelExtras(updated);
  }

  function resetProgress() {
    const confirmed = window.confirm('Moechtest du wirklich alles zuruecksetzen?');
    if (!confirmed) return;

    setChecked(months.map(() => ({ tierarzt: false, klarna: false })));
    setModelExtras(months.map(() => ''));
    localStorage.removeItem('traceChecked');
    localStorage.removeItem('traceModelExtras');
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <h1>
            <span>Trace</span> Finance Glow-Up
          </h1>
          <p>Jeder Monat bringt dich weiter Richtung Freiheit & Belohnung 💜</p>
        </div>

        <div className="period-card">
          <div className="period-icon">📅</div>
          <div>
            <strong>Zeitraum</strong>
            <p>01.06.2026 – 31.05.2027</p>
            <span>12 Monate Plan</span>
          </div>
          <button onClick={resetProgress}>Reset</button>
        </div>
      </section>

      <section className="goal-grid">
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

        <div className="reward-card">
          <div className="reward-head">
            <div className="reward-icon">🎁</div>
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
            <div className="circle-inner">
              <strong>{cosmeticProgress.toFixed(1)}%</strong>
              <span>Ziel erreicht</span>
            </div>
          </div>

          <p className="reward-note">Du arbeitest fuer deine Traeume. Bleib dran, du schaffst das!</p>
        </div>
      </section>

      <section className="tracker-section">
        <div className="tracker-title">
          <div className="tracker-icon">📅</div>
          <div>
            <h2>Dein Monats-Tracker</h2>
            <p>Hake ab, wenn du im Monat gezahlt hast.</p>
          </div>
        </div>

        <div className="month-grid">
          {months.map((month, i) => (
            <article className="month-card" key={`${month.name}-${month.year}`}>
              <h3>{month.name}</h3>
              <p>{month.year}</p>

              <label className="check-row">
                <input
                  type="checkbox"
                  checked={checked[i].tierarzt}
                  onChange={() => toggle(i, 'tierarzt')}
                />
                <span>Tierarzt {month.tierarzt} €</span>
              </label>

              {month.klarna > 0 && (
                <label className="check-row violet">
                  <input
                    type="checkbox"
                    checked={checked[i].klarna}
                    onChange={() => toggle(i, 'klarna')}
                  />
                  <span>Klarna {month.klarna} €</span>
                </label>
              )}

              <label className="model-field">
                <span>Model</span>
                <input
                  type="number"
                  min="0"
                  value={modelExtras[i]}
                  onChange={(event) => updateModelExtra(i, event.target.value)}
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

function GoalCard({
  title,
  target,
  amount,
  percent,
  color,
  icon,
  done,
}: {
  title: string;
  target: string;
  amount: string;
  percent: number;
  color: string;
  icon: string;
  done?: boolean;
}) {
  return (
    <article className="goal-card">
      <div className="goal-head">
        <div className="goal-icon" style={{ color }}>
          {icon}
        </div>
        <div>
          <h2 style={{ color: done ? '#f97316' : undefined }}>{title}</h2>
          <p>Ziel: {target}</p>
        </div>
      </div>

      <div className={done ? 'goal-amount green' : 'goal-amount'} style={{ color: done ? '#22c55e' : color }}>
        {amount}
      </div>

      <div className="goal-percent">
        <strong>{percent.toFixed(1)}%</strong> Ziel erreicht {done ? '✅' : ''}
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%`, background: color }} />
      </div>
    </article>
  );
}
