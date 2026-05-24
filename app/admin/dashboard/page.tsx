"use client";

// ============================================================
// DashboardPage.tsx — Biodata Dashboard (Haesak / Aprionawan Sakti)
// Color palette: Dreamy Pastel · Blue Lavender · Glassmorphism
// ============================================================
// 📸 CATATAN FOTO:
//   Ganti nilai PHOTO_URL di bawah ini dengan path foto kamu.
//   Contoh: "/images/foto-haesak.jpg"  atau URL eksternal.
//   Pastikan foto square (1:1), minimal 300×300px.
//   Jika PHOTO_URL kosong (""), akan tampil icon placeholder.
// ============================================================

const PHOTO_URL = "/profile.jpeg"; // 👈 isi path / URL foto kamu di sini

const education = [
  { title: "MTsN 2 Kota Kediri", sub: "Kediri", year: "2021–2024", accent: "blue" },
  { title: "SMK Telkom Malang", sub: "Malang", year: "2024–2027", accent: "blue" },
];

const organizations = [
  { title: "Community of Moklet English Talent", role: "Media Social", year: "2024 - Now" },
  { title: "Media Moklet", role: "Anggota", year: "2024 – Now" },

];

const software = [
  { name: "Canva", level: "Medium", pct: 89 },
  { name: "Figma", level: "Medium", pct: 80 },
  { name: "CapCut", level: "Medium", pct: 65 },
  { name: "Visual Studio Code", level: "Medium", pct: 80 },
  
];

const pills = ["Students", "Social Media Design", "English Communication", "Video Editing"];

const details = [
  { label: "Brand Name", value: "Ari", color: "#1a0a2e" },
  { label: "Full Name", value: "Okta Zulfi Ashari", color: "#1a0a2e" },
  { label: "School", value: "SMK Telkom Malang", color: "#6C3483" },
  { label: "Major", value: "FrontEnd", color: "#5DADE2" },
];

export default function DashboardPage() {
  return (
    <>
      <style>{css}</style>

      <div className="bio-wrap">

        {/* ── HERO ── */}
        <div className="glass hero-card">
          {/* Photo */}
          <div className="photo-frame">
            <div className="photo-inner">
              {PHOTO_URL ? (
                <img
                  src={PHOTO_URL}
                  alt="Foto profil Ari"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
                />
              ) : (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#7FB3D5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4"/>
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
              )}
            </div>
            <span className="photo-badge">2 YRS SCH</span>
          </div>

          {/* Text */}
          <div className="hero-text">
            <p className="hero-hello">Hello!!</p>
            <h1 className="hero-name">
              I&apos;m <span className="gradient-text">Ari</span>
            </h1>
            <p className="hero-role">Student in SMK Telkom Malang</p>
            <p className="hero-tagline">
              My real name is Okta Zulfi Ashari — you can call me Ari, that&apos;s my branding name.
            </p>
            <div className="pill-row">
              {pills.map((p) => (
                <span key={p} className="pill">{p}</span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            <div className="stat-item">
              <p className="stat-number">2</p>
              <p className="stat-label">Years Exp.</p>
            </div>
            <div className="stat-divider" />
          </div>
        </div>

        {/* ── ABOUT + DETAILS ── */}
        <div className="grid-2">
          <div className="glass info-card">
            <p className="section-title">About Me</p>
            <p className="about-text">
              Saya siswa SMK kelas 11 dengan minat di bidang Frontend dan komunikasi Bahasa Inggris. 
              Sangat terorganisir, disiplin, dan tepat waktu, dengan kebiasaan konsisten dalam 
              menjaga tugas terstruktur dan terjadwal dengan baik. Sangat termotivasi untuk menjelajahi 
              bidang seperti desain dan selalu berkomitmen untuk terus meningkatkan keterampilan pribadi.
            </p>
          </div>

          <div className="glass info-card">
            <p className="section-title">Details</p>
            <div className="details-list">
              {details.map((d) => (
                <div key={d.label} className="details-row">
                  <span className="details-label">{d.label}</span>
                  <span className="details-value" style={{ color: d.color }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── EDUCATION + EXPERIENCE ── */}
        <div className="grid-2">
          <div className="glass info-card">
            <p className="section-title">Education</p>
            {education.map((e) => (
              <div key={e.title} className="edu-row">
                <div className={`edu-dot${e.accent === "purple" ? " edu-dot-purple" : ""}`} />
                <div style={{ flex: 1 }}>
                  <p className="edu-title">{e.title}</p>
                  <p className="edu-sub">{e.sub}</p>
                </div>
                <span className={`edu-year${e.accent === "purple" ? " edu-year-purple" : ""}`}>
                  {e.year}
                </span>
              </div>
            ))}
          </div>

          <div className="glass info-card">
            <p className="section-title">Organizations</p>
            {organizations.map((org) => (
              <div key={org.title} className="exp-item">
                <p className="exp-title">{org.title}</p>
                <p className="exp-role">{org.role}</p>
                <p className="exp-year">{org.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── SOFTWARE ── */}
        <div className="glass info-card" style={{ marginBottom: "1rem" }}>
          <p className="section-title">Software Skills</p>
          <div className="sw-grid">
            {software.map((s) => (
              <div key={s.name} className={`sw-item${s.full ? " sw-item-full" : ""}`}>
                <div className="sw-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6C3483" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1"/>
                    <rect x="14" y="3" width="7" height="7" rx="1"/>
                    <rect x="3" y="14" width="7" height="7" rx="1"/>
                    <rect x="14" y="14" width="7" height="7" rx="1"/>
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <p className="sw-name">{s.name}</p>
                  <p className="sw-level-text">{s.level}</p>
                  <div className="bar-wrap">
                    <div className="bar-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
                <span className="sw-pct">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>

      

      </div>
    </>
  );
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap');

  :root {
    --blue:   #5DADE2;
    --blue-p: #7FB3D5;
    --purple: #6C3483;
    --bg1:    #dbefff;
    --bg2:    #f3ecff;
    --bg3:    #f8eaff;
    --ink:    #1a0a2e;
  }

  .bio-wrap {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: linear-gradient(135deg, var(--bg1) 0%, var(--bg2) 50%, var(--bg3) 100%);
    min-height: 100vh;
    padding: 2rem;
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
  }

  .bio-wrap::before {
    content: '';
    position: absolute;
    top: -140px; left: -100px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(93,173,226,0.20) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
  }

  .bio-wrap::after {
    content: '';
    position: absolute;
    bottom: -120px; right: -80px;
    width: 450px; height: 450px;
    background: radial-gradient(circle, rgba(108,52,131,0.14) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
  }

  .glass {
    background: rgba(255,255,255,0.75);
    border: 1px solid rgba(255,255,255,0.90);
    border-radius: 22px;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 8px 40px rgba(108,52,131,0.10), 0 2px 8px rgba(0,0,0,0.05);
    position: relative;
    z-index: 1;
  }

  /* ── SECTION TITLE ── */
  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--purple);
    margin: 0 0 18px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, rgba(108,52,131,0.25), transparent);
  }

  /* ── HERO CARD ── */
  .hero-card {
    padding: 2.5rem 2rem;
    margin-bottom: 1.25rem;
    display: flex;
    align-items: center;
    gap: 2.5rem;
    min-height: 200px;
  }

  /* ── PHOTO ── */
  .photo-frame {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--blue-p), var(--purple));
    padding: 3px;
    flex-shrink: 0;
    position: relative;
  }
  .photo-inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--bg1), var(--bg2));
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .photo-badge {
    position: absolute;
    bottom: 6px; right: 6px;
    background: var(--purple);
    color: #fff;
    font-size: 9px;
    font-weight: 800;
    padding: 4px 9px;
    border-radius: 20px;
    letter-spacing: 0.06em;
    white-space: nowrap;
    box-shadow: 0 2px 8px rgba(108,52,131,0.35);
  }

  /* ── HERO TEXT ── */
  .hero-text { flex: 1; min-width: 0; }
  .hero-hello {
    font-size: 11px;
    font-weight: 700;
    color: var(--blue);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    margin: 0 0 4px;
  }
  .hero-name {
    font-family: 'Syne', sans-serif;
    font-size: 38px;
    font-weight: 800;
    color: var(--ink);
    margin: 0 0 6px;
    line-height: 1.05;
  }
  .gradient-text {
    background: linear-gradient(135deg, var(--blue), var(--purple));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero-role {
    font-size: 15px;
    color: var(--purple);
    font-weight: 600;
    margin: 0 0 8px;
  }
  .hero-tagline {
    font-size: 13px;
    color: rgba(26,10,46,0.50);
    line-height: 1.6;
    max-width: 320px;
    margin: 0;
  }
  .pill-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 14px;
  }
  .pill {
    font-size: 11px;
    font-weight: 600;
    padding: 5px 14px;
    border-radius: 20px;
    background: rgba(93,173,226,0.14);
    color: #1a6a9a;
    letter-spacing: 0.03em;
  }

  /* ── HERO STATS ── */
  .hero-stats {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
    padding: 1rem 1.5rem;
    background: rgba(108,52,131,0.05);
    border: 1px solid rgba(108,52,131,0.10);
    border-radius: 18px;
    min-width: 100px;
  }
  .stat-item { text-align: center; }
  .stat-number {
    font-family: 'Syne', sans-serif;
    font-size: 36px;
    font-weight: 800;
    color: var(--purple);
    line-height: 1;
    margin: 0 0 2px;
  }
  .stat-label {
    font-size: 11px;
    color: rgba(26,10,46,0.45);
    font-weight: 500;
    margin: 0;
    white-space: nowrap;
  }
  .stat-divider {
    width: 40px;
    height: 1px;
    background: rgba(108,52,131,0.15);
  }

  /* ── GRID ── */
  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
    margin-bottom: 1.25rem;
  }
  .info-card { padding: 1.75rem 2rem; }

  /* ── ABOUT ── */
  .about-text {
    font-size: 13.5px;
    color: rgba(26,10,46,0.62);
    line-height: 1.75;
    margin: 0;
  }

  /* ── DETAILS ── */
  .details-list { display: flex; flex-direction: column; gap: 14px; }
  .details-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(108,52,131,0.07);
  }
  .details-row:last-child { border-bottom: none; padding-bottom: 0; }
  .details-label { color: rgba(26,10,46,0.45); font-weight: 500; }
  .details-value { font-weight: 700; }

  /* ── EDUCATION ── */
  .edu-row {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 14px 0;
    border-bottom: 1px solid rgba(108,52,131,0.07);
  }
  .edu-row:last-child { border-bottom: none; padding-bottom: 0; }
  .edu-dot {
    width: 12px; height: 12px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--blue), var(--purple));
    flex-shrink: 0;
    margin-top: 3px;
  }
  .edu-dot-purple { background: linear-gradient(135deg, var(--blue-p), var(--purple)); }
  .edu-title { font-size: 14px; font-weight: 700; color: var(--ink); margin: 0 0 3px; }
  .edu-sub { font-size: 12px; color: rgba(26,10,46,0.45); margin: 0; }
  .edu-year {
    margin-left: auto;
    font-size: 11px;
    font-weight: 700;
    color: var(--blue);
    background: rgba(93,173,226,0.14);
    padding: 3px 12px;
    border-radius: 20px;
    flex-shrink: 0;
    height: fit-content;
    white-space: nowrap;
  }
  .edu-year-purple { color: var(--purple); background: rgba(108,52,131,0.10); }

  /* ── EXPERIENCE ── */
  .exp-item {
    padding: 14px 16px;
    border-radius: 14px;
    background: rgba(108,52,131,0.05);
    border: 1px solid rgba(108,52,131,0.09);
    margin-bottom: 10px;
    transition: background 0.2s;
  }
  .exp-item:last-child { margin-bottom: 0; }
  .exp-item:hover { background: rgba(108,52,131,0.09); }
  .exp-title { font-size: 14px; font-weight: 700; color: var(--ink); margin: 0 0 3px; }
  .exp-role { font-size: 12px; color: var(--purple); font-weight: 600; margin: 0 0 3px; }
  .exp-year { font-size: 11px; color: rgba(26,10,46,0.38); margin: 0; }

  /* ── SOFTWARE ── */
  .sw-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .sw-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    border-radius: 14px;
    background: rgba(255,255,255,0.65);
    border: 1px solid rgba(255,255,255,0.95);
    box-shadow: 0 2px 12px rgba(108,52,131,0.06);
  }
  .sw-item-full { grid-column: 1 / -1; }
  .sw-icon {
    width: 40px; height: 40px;
    border-radius: 10px;
    background: rgba(108,52,131,0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .sw-name { font-size: 13px; font-weight: 700; color: var(--ink); margin: 0 0 2px; }
  .sw-level-text { font-size: 11px; color: rgba(26,10,46,0.42); margin: 0 0 6px; }
  .bar-wrap {
    height: 4px;
    background: rgba(108,52,131,0.10);
    border-radius: 3px;
    overflow: hidden;
  }
  .bar-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(to right, var(--blue), var(--purple));
  }
  .sw-pct {
    font-size: 12px;
    font-weight: 700;
    color: var(--purple);
    margin-left: auto;
    flex-shrink: 0;
  }

  /* ── NOTE ── */
  .note-box {
    background: linear-gradient(135deg, rgba(93,173,226,0.10), rgba(108,52,131,0.08));
    border: 1px dashed rgba(108,52,131,0.25);
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 12px;
    color: var(--purple);
    line-height: 1.7;
  }
  .note-box strong { font-weight: 700; color: #5a2077; }
  .note-box code {
    background: rgba(108,52,131,0.08);
    padding: 1px 6px;
    border-radius: 4px;
    font-size: 11px;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .grid-2 { grid-template-columns: 1fr; }
    .hero-card { flex-direction: column; text-align: center; padding: 2rem 1.5rem; gap: 1.5rem; }
    .hero-stats { flex-direction: row; width: 100%; justify-content: space-around; padding: 1rem; }
    .stat-divider { width: 1px; height: 40px; }
    .hero-tagline { max-width: 100%; }
    .pill-row { justify-content: center; }
    .sw-grid { grid-template-columns: 1fr; }
    .sw-item-full { grid-column: auto; }
    .hero-name { font-size: 28px; }
  }
`;
