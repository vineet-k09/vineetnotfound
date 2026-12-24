import React, { useState } from "react";

const chip = (on?: boolean) =>
  `rounded-lg border-2 px-2 py-1 text-xs font-semibold cursor-pointer ${on ? "bg-[var(--lime)] border-[var(--lime)] text-[#17122E]" : "border-white/25 hover:border-[var(--lime)]"}`;
const row = "flex flex-wrap items-center gap-1.5";
const box = "rounded-lg border border-white/20 p-2";
const flip = <T,>(a: T[], v: T) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);

const ViewBlk = () => {
  const [raw, setRaw] = useState(false);
  const parts = [["nvme0n1p7", "Day-to-day Work", 62], ["sda4", "Brain Fuse", 81], ["sda5", "Library", 34]] as const;
  return (<>
    <div className={row}><button className={chip(!raw)} onClick={() => setRaw(false)}>viewblk</button><button className={chip(raw)} onClick={() => setRaw(true)}>raw device names</button></div>
    <div className="font-mono text-xs leading-6">
      {parts.map(([dev, name, pct]) => (<div key={dev} className="mt-1">
        <div>├── <span className="text-[var(--lime)]">{dev}</span> {!raw && <b>{name}</b>}</div>
        {!raw && <div className={pct > 75 ? "text-yellow-300" : "text-[var(--lime)]"}>│ [{"█".repeat(Math.round(pct / 5)).padEnd(20, "░")}] {pct}%</div>}
      </div>))}
    </div>
  </>);
};

const Readit = () => {
  const [src, setSrc] = useState("# Hello\nType here, **watch** it reload.\n- [x] instant");
  const bold = (s: string) => s.split("**").map((t, i) => (i % 2 ? <b key={i}>{t}</b> : t));
  return (<div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
    <textarea aria-label="Markdown source" value={src} onChange={(e) => setSrc(e.target.value)} className={`${box} font-mono text-xs bg-transparent resize-none`} />
    <div className="rounded-lg bg-white text-[#17122E] p-2 text-sm overflow-auto">
      {src.split("\n").map((l, i) => l.startsWith("# ") ? <h4 key={i} className="text-lg font-extrabold border-b">{l.slice(2)}</h4>
        : /^- \[[ x]\] /.test(l) ? <div key={i}>{l[3] === "x" ? "☑" : "☐"} {bold(l.slice(6))}</div>
        : <p key={i}>{bold(l)}</p>)}
    </div>
  </div>);
};

const Mail = () => {
  const [tab, setTab] = useState("Inbox");
  const [gone, setGone] = useState<number[]>([]);
  const mails = [["CI bot", "Build passed", true], ["Asha", "Notes from today", false], ["GitHub", "New star on readit", true]] as const;
  const list = mails.map((x, i) => ({ x, i })).filter(({ x, i }) => tab === "Archived" ? gone.includes(i) : !gone.includes(i) && (tab === "Inbox" || x[2]));
  return (<>
    <div className={row}>{["Inbox", "Unread", "Archived"].map((t) => <button key={t} className={chip(tab === t)} onClick={() => setTab(t)}>{t}</button>)}</div>
    {list.map(({ x: [from, sub, unread], i }) => (<div key={i} className={`${box} flex justify-between gap-2 text-xs`}>
      <span>{unread && <span className="text-[var(--pink)]">● </span>}<b>{from}</b> {sub}</span>
      <button className="underline cursor-pointer" onClick={() => setGone(flip(gone, i))}>{gone.includes(i) ? "Restore" : "Archive"}</button>
    </div>))}
    {!list.length && <p className="text-xs">Nothing here. Restore mail from Archived.</p>}
  </>);
};

const AirNotes = () => {
  const [up, setUp] = useState<number[]>([]);
  const [played, setPlayed] = useState<string[]>([]);
  const notes = [["C4", 261.6], ["D4", 293.7], ["E4", 329.6], ["F4", 349.2], ["G4", 392]] as const;
  const toggle = (f: number) => {
    const next = flip(up, f); setUp(next);
    if (!next.length) return;
    const [name, hz] = notes[next.length - 1];
    setPlayed((p) => [...p.slice(-7), name]);
    const ac = new AudioContext(), o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = hz; g.gain.setValueAtTime(0.15, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.6);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.6); o.onended = () => ac.close();
  };
  return (<>
    <div className="flex items-end justify-center gap-1.5 h-32">
      {[48, 90, 110, 96, 72].map((h, f) => <button key={f} aria-label={`Finger ${f + 1}`} aria-pressed={up.includes(f)} onClick={() => toggle(f)}
        style={{ height: up.includes(f) ? h : 30 }} className={`w-9 rounded-t-full transition-all cursor-pointer ${up.includes(f) ? "bg-[var(--lime)]" : "bg-white/25"}`} />)}
    </div>
    <div className="mx-auto w-52 rounded-b-3xl bg-white/25 h-6 -mt-2" />
    <p className="text-center text-sm">{up.length ? `${up.length} up → ${notes[up.length - 1][0]}` : "Raise a finger to play"}</p>
    <p className="text-center font-mono text-xs text-[var(--pink)] h-4">{played.join(" ♪ ")}</p>
  </>);
};

const IConnect = () => {
  const [seen, setSeen] = useState<string[]>([]);
  const [last, setLast] = useState<{ hit: boolean } | null>(null);
  const [total, setTotal] = useState(0);
  const ask = (q: string) => { const hit = seen.includes(q); setLast({ hit }); setTotal(total + 1); if (!hit) setSeen([...seen, q]); };
  return (<>
    <p className="text-xs">Ask a question, then ask it again.</p>
    <div className={row}>{["Summarise course", "Suggest next module", "Quiz me"].map((q) => <button key={q} className={chip()} onClick={() => ask(q)}>{q}</button>)}</div>
    {["Node gateway", "Redis cache", "FastAPI agent", "Vertex AI"].map((n, i) => (
      <div key={n} className={`${box} text-xs ${last && (i < 2 || !last.hit) ? "!border-[var(--lime)] text-[var(--lime)]" : "opacity-50"}`}>{n}{i === 1 && last && (last.hit ? ": hit, answered here" : ": miss")}</div>
    ))}
    <p className="text-xs">{total} requests, {seen.length} model calls</p>
  </>);
};

const Sac = () => {
  const [q, setQ] = useState(1);
  const [notes, setNotes] = useState<number[]>([]);
  return (<>
    <div className="flex items-end gap-3 h-32">{[70, 45, 95, 62].map((h, i) => <button key={i} onClick={() => setQ(i)} style={{ height: `${h}%` }} className={`flex-1 rounded-t-md cursor-pointer text-xs font-bold ${q === i ? "bg-[var(--lime)] text-[#17122E]" : "bg-white/20"}`}>Q{i + 1}</button>)}</div>
    <div className={`${box} text-xs`}>Context sent to the widget: <span className="font-mono text-[var(--pink)]">{`{ quarter: "Q${q + 1}" }`}</span></div>
    <button className={chip(notes.includes(q))} onClick={() => setNotes(flip(notes, q))}>{notes.includes(q) ? "Remove comment" : `Comment on Q${q + 1}`}</button>
    <p className="text-xs">{notes.length ? `Summary input: comments on ${notes.map((n) => `Q${n + 1}`).join(", ")}` : "No comments yet."}</p>
  </>);
};

const Endxiety = () => {
  const [posts, setPosts] = useState(["Exams this week. Breathing slowly.", "Finally slept well."]);
  const [liked, setLiked] = useState<string[]>([]);
  return (<>
    <p className="text-xs">Post anonymously (stays on this page).</p>
    <div className={row}>{["Rough day", "Small win today"].map((t) => <button key={t} className={chip()} disabled={posts.includes(t)} onClick={() => setPosts([t, ...posts])}>+ {t}</button>)}</div>
    {posts.slice(0, 3).map((p) => <div key={p} className={`${box} flex justify-between text-sm`}>{p}<button aria-label="Like" aria-pressed={liked.includes(p)} className="cursor-pointer text-[var(--pink)]" onClick={() => setLiked(flip(liked, p))}>{liked.includes(p) ? "♥" : "♡"}</button></div>)}
  </>);
};

const Biblio = () => {
  const books = ["Dune", "Emma", "Dracula", "Cosmos"];
  const readers = [["Dune", "Cosmos"], ["Emma", "Dracula"], ["Dune", "Dracula"]];
  const [mine, setMine] = useState<string[]>(["Dune"]);
  const score = (b: string) => readers.reduce((s, r) => s + (r.includes(b) ? r.filter((x) => mine.includes(x)).length : 0), 0);
  const pick = books.filter((b) => !mine.includes(b) && score(b) > 0).sort((a, b) => score(b) - score(a))[0];
  return (<>
    <p className="text-xs">Tap the books you liked. Similar readers vote (simplified).</p>
    <div className={row}>{books.map((b) => <button key={b} className={chip(mine.includes(b))} onClick={() => setMine(flip(mine, b))}>{b}</button>)}</div>
    {readers.map((r, i) => <div key={i} className={`${box} text-xs ${r.some((b) => mine.includes(b)) ? "" : "opacity-40"}`}>Reader {i + 1}: {r.join(", ")}</div>)}
    <p className="text-lg font-display font-bold text-[var(--lime)]">{pick ? `Try ${pick}` : "Pick a book to get a suggestion"}</p>
  </>);
};

const Skill = () => {
  const [teacher, setTeacher] = useState(false);
  const [kind, setKind] = useState("Text");
  const [joined, setJoined] = useState(false);
  return (<>
    <div className={row}><button className={chip(!teacher)} onClick={() => setTeacher(false)}>Student</button><button className={chip(teacher)} onClick={() => setTeacher(true)}>Teacher</button></div>
    <div className={row}>{["Text", "PDF", "Video"].map((k) => <button key={k} className={chip(kind === k)} onClick={() => setKind(k)}>{k}</button>)}</div>
    <div className={`${box} h-24 grid place-items-center text-3xl`}>{kind === "Text" ? "¶" : kind === "PDF" ? "📄" : "▶"}</div>
    <button className={chip(!teacher && joined)} onClick={() => !teacher && setJoined(!joined)}>{teacher ? `Editing ${kind} lesson` : joined ? "Enrolled ✓" : "Enrol in course"}</button>
  </>);
};

const DbNotes = () => {
  const [s, setS] = useState([2, 1, 0]);
  const label = ["not started", "ongoing", "done"];
  return (<>
    <p className="text-xs">Click a status to cycle it.</p>
    {["Gym · 10 reps", "Reading · 12 pages", "DSA · 30 mins"].map((a, i) => <div key={a} className={`${box} flex justify-between text-sm`}>{a}<button className={chip(s[i] === 2)} onClick={() => setS(s.map((v, j) => (j === i ? (v + 1) % 3 : v)))}>{label[s[i]]}</button></div>)}
    <div className="h-2 rounded bg-white/20"><div className="h-full rounded bg-[var(--pink)] transition-all" style={{ width: `${(s.filter((v) => v === 2).length / 3) * 100}%` }} /></div>
  </>);
};

const Saarthi = () => {
  const [kn, setKn] = useState(false);
  const [i, setI] = useState(0);
  const needs = [["Small business", "ಸಣ್ಣ ವ್ಯಾಪಾರ", "MUDRA"], ["Pension", "ಪಿಂಚಣಿ", "NSAP"], ["Farming", "ಕೃಷಿ", "AIF"]];
  return (<>
    <div className={row}><button className={chip(!kn)} onClick={() => setKn(false)}>English</button><button className={chip(kn)} onClick={() => setKn(true)}>ಕನ್ನಡ</button></div>
    <div className="flex items-center justify-center gap-1 h-20" aria-hidden="true">{[20, 44, 64, 30, 56, 24, 40].map((h, j) => <span key={j} className="w-2 rounded-full bg-[var(--pink)] transition-all" style={{ height: h * (1 - ((i + j) % 3) * 0.25) }} />)}</div>
    <div className={row}>{needs.map((n, j) => <button key={n[2]} className={chip(i === j)} onClick={() => setI(j)}>{n[kn ? 1 : 0]}</button>)}</div>
    <div className={`${box} text-sm`}>→ <b className="text-[var(--lime)]">{needs[i][2]}</b></div>
  </>);
};

const Curator = () => {
  const [sel, setSel] = useState<string[]>([]);
  const [docs, setDocs] = useState<string[]>(["viewblk"]);
  return (<>
    <p className="text-xs">Select repos, then fix them in one go (sample data).</p>
    {["viewblk", "old-experiment", "college-lab"].map((r) => <label key={r} className={`${box} flex justify-between text-xs cursor-pointer`}><span><input type="checkbox" className="mr-2" checked={sel.includes(r)} onChange={() => setSel(flip(sel, r))} />{r}</span><span className={docs.includes(r) ? "text-[var(--lime)]" : "text-[var(--pink)]"}>{docs.includes(r) ? "README ✓" : "no README"}</span></label>)}
    <button className={chip(sel.length > 0)} disabled={!sel.length} onClick={() => { setDocs([...new Set([...docs, ...sel])]); setSel([]); }}>Add README to {sel.length} selected</button>
  </>);
};

export const DEMOS: Record<string, React.FC> = {
  ViewBlk, Readit, "Gmail Desktop Widget": Mail, AirNotes, "iConnect 2.0": IConnect, "SAC Commenting": Sac,
  Endxiety, BiblioVerse: Biblio, SkillMatrix: Skill, "DB Notes": DbNotes, "Saarthi AI": Saarthi, "GitHub Repo Curator": Curator,
};
