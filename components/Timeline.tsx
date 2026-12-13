import type { TimelineEntry } from "@/lib/content";

const MW = 44; // px per month
const PAD = 60;
const CARD = 196;

const toM = (ym: string) => { const [y, m] = ym.split("-").map(Number); return y * 12 + (m - 1); };

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  if (!entries.length) return null;
  const now = new Date();
  const nowM = now.getFullYear() * 12 + now.getMonth();
  const items = entries.map((e) => {
    const s = toM(e.start);
    const end = e.current || !e.end ? Math.max(nowM, s) : toM(e.end);
    return { ...e, s, e: end, milestone: !e.current && e.end === e.start };
  });
  const startYear = Math.floor(Math.min(...items.map((i) => i.s)) / 12);
  const endM = Math.max(...items.map((i) => i.e)) + 6;
  const x = (m: number) => PAD + (m - startYear * 12) * MW;
  const width = x(endM) + CARD + PAD;

  // stack overlapping spans into lanes
  const laneEnd: number[] = [];
  const lanes = items.map((it) => {
    if (it.milestone) return 0;
    let l = laneEnd.findIndex((e) => e <= it.s);
    if (l === -1) { l = laneEnd.length; laneEnd.push(0); }
    laneEnd[l] = it.e;
    return l;
  });

  // alternate cards above/below the line, nudging right if two would collide
  const lastRight = { up: -Infinity, down: -Infinity };
  const cards = items.map((it, i) => {
    const side = i % 2 === 0 ? "up" : "down";
    const left = Math.max(x(it.s), lastRight[side] + 16);
    lastRight[side] = left + CARD;
    return { side, left };
  });

  const years: number[] = [];
  for (let y = startYear; y * 12 <= endM; y++) years.push(y);

  return (
    <>
      <div className="tl-scroll">
        <div className="tl" style={{ width }}>
          <div className="tl-axis" />
          {years.map((y) => (
            <div key={y}>
              <div className="tl-tick" style={{ left: x(y * 12) }} />
              <div className="tl-year" style={{ left: x(y * 12) + 6 }}>{y}</div>
            </div>
          ))}
          {items.map((it, i) =>
            it.milestone ? (
              <div key={it.slug + "b"} className="tl-bar" style={{ left: x(it.s) - 6, top: 294, width: 12, height: 12, borderRadius: 6 }} title={it.label} />
            ) : (
              <div key={it.slug + "b"} className="tl-bar" title={it.label}
                style={{ left: x(it.s), width: Math.max(8, x(it.e) - x(it.s)), top: 306 + lanes[i] * 10, opacity: lanes[i] === 0 ? 1 : 0.55 }} />
            )
          )}
          {items.map((it, i) => {
            const c = cards[i];
            const up = c.side === "up";
            return (
              <div key={it.slug}>
                <div className="tl-stem" style={up ? { left: c.left, top: 266, height: 32 } : { left: c.left, top: 322, height: 40 }} />
                <div className="tl-card" style={{ left: c.left, top: up ? 40 : 366 }}>
                  {it.image ? <img className="tl-img" src={it.image} alt="" /> : <div className="tl-img" aria-hidden="true" />}
                  <div className="tl-date">{it.dateLabel}</div>
                  <div className="tl-label">{it.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="legend">
        <span><i />Primary role</span>
        <span><i style={{ opacity: 0.55 }} />Running at the same time</span>
        <span>Drag or scroll sideways →</span>
      </div>
    </>
  );
}
