"use client";

import { useState } from "react";
import { SITE, waLink } from "./config";
import WhatsAppIcon from "./components/WhatsAppIcon";

const services = [
  {
    k: "01 — SAT",
    title: "Digital SAT Hazırlık",
    desc: "Matematik ve sözel bölümlerde sıfırdan ileri seviyeye, dijital formatın stratejilerine odaklı hazırlık.",
    items: ["Birebir ve grup dersleri", "Digital SAT Math yaz programı", "Deneme sınavı ve analiz"],
  },
  {
    k: "02 — AP",
    title: "AP Sınav Hazırlığı",
    desc: "AP Physics (1, C: Mechanics, E&M) ve AP Calculus BC başta olmak üzere konu anlatımı ve soru çözümü.",
    items: ["Konu bazlı ilerleme", "Geçmiş sınav çözümleri", "Sınav tahmin çalışmaları"],
  },
  {
    k: "03 — IB",
    title: "IB Matematik & Sınav",
    desc: "IB Mathematics (AA / AI) içeriğinde konu anlatımı, çözümlü sorular ve sınav dönemine yönelik hazırlık.",
    items: ["AA ve AI yolakları", "Çözümlü soru bankası", "Tahmin paper çalışmaları"],
  },
  {
    k: "04 — Danışmanlık",
    title: "Süreç Danışmanlığı",
    desc: "Sınav takviminden hedef skor planına, doğru zamanlama ve strateji ile tüm sürecin yönetimi.",
    items: ["Kişiye özel yol haritası", "İlerleme takibi", "Veli bilgilendirmesi"],
  },
];

const reasons = [
  { n: "01", h: "15+ yıllık saha deneyimi", p: "2008'den bu yana yalnızca sınav hazırlığına odaklanmış, binlerce öğrencinin sürecini yönetmiş bir kadro." },
  { n: "02", h: "Kendi dijital platformumuz", p: "Deneme sınavları, ödev takibi ve skor analizini tek yerde toplayan öğrenci panelimizle ilerleme şeffaf." },
  { n: "03", h: "Ölçülebilir ilerleme", p: "Her öğrencinin başlangıç skoru, hedefi ve gelişimi düzenli olarak ölçülür ve raporlanır." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header>
        <div className="wrap nav">
          <div className="logo">OĞUZ ARAS <span>Danışmanlık</span></div>
          <nav className="nav-links" style={{ display: menuOpen ? "flex" : undefined }}>
            <a href="#hizmetler" onClick={() => setMenuOpen(false)}>Hizmetler</a>
            <a href="#neden" onClick={() => setMenuOpen(false)}>Neden Biz</a>
            <a href="#iletisim" onClick={() => setMenuOpen(false)}>İletişim</a>
            <a className="nav-cta" href={waLink} target="_blank" rel="noopener">WhatsApp&apos;tan Yaz</a>
          </nav>
          <button className="burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Menü">☰</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-mark">A+</div>
        <div className="wrap">
          <div className="eyebrow">SAT · AP · IB · Üniversite Danışmanlığı</div>
          <h1>Hedefin yurt dışı değilse bile, <em>en iyi skor</em> hedefin olsun.</h1>
          <p className="lead">2008&apos;den bu yana SAT, AP ve IB sınav hazırlığında öğrencilere birebir ve grup formatında rehberlik ediyorum. Her yıl yüzlerce öğrenci, doğru stratejiyle hedeflediği skora ulaşıyor.</p>
          <div className="btn-row">
            <a className="btn-wa" href={waLink} target="_blank" rel="noopener">
              <WhatsAppIcon /> Ücretsiz Ön Görüşme
            </a>
            <a className="btn-ghost" href="#hizmetler">Hizmetleri İncele</a>
          </div>
          <div className="hero-stats">
            <div className="stat"><div className="num">2008</div><div className="lbl">Bu yana</div></div>
            <div className="stat"><div className="num">100+</div><div className="lbl">Yıllık öğrenci</div></div>
            <div className="stat"><div className="num">SAT · AP · IB</div><div className="lbl">Uzmanlık alanı</div></div>
          </div>
        </div>
      </section>

      <section id="hizmetler">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Ne sunuyoruz</div>
            <h2>Hedefe göre kurgulanmış programlar</h2>
            <p>Her öğrencinin başlangıç noktası ve hedefi farklı. Programları buna göre planlıyoruz — birebir ya da küçük grup.</p>
          </div>
          <div className="cards">
            {services.map((s) => (
              <div className="card" key={s.k}>
                <div className="k">{s.k}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="neden">
        <div className="wrap why-grid">
          <div>
            <div className="sec-head" style={{ marginBottom: 32 }}>
              <div className="eyebrow">Neden Oğuz Aras</div>
              <h2>Deneyim, sistem ve sonuç</h2>
            </div>
            <div className="why-list">
              {reasons.map((r) => (
                <div className="why-item" key={r.n}>
                  <div className="why-num">{r.n}</div>
                  <div><h3>{r.h}</h3><p>{r.p}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="quote">
            <p>&quot;Doğru hazırlık, daha çok çalışmak değil; doğru şeye doğru zamanda çalışmaktır.&quot;</p>
            <div className="who">Oğuz Aras · Kurucu</div>
          </div>
        </div>
      </section>

      <section id="iletisim" style={{ paddingBottom: 90 }}>
        <div className="cta-band">
          <h2>Çocuğunuzun hedefini konuşalım</h2>
          <p>Ücretsiz ön görüşmede mevcut durumu değerlendirip size en uygun programı birlikte planlayalım.</p>
          <a className="btn-wa" href={waLink} target="_blank" rel="noopener">
            <WhatsAppIcon fill="#0b6b5b" /> WhatsApp&apos;tan Yazın
          </a>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-col">
              <div className="logo" style={{ color: "#fff", marginBottom: 12 }}>OĞUZ ARAS <span style={{ color: "var(--wa)" }}>Danışmanlık</span></div>
              <p style={{ maxWidth: "34ch", color: "#8b9aa8" }}>2008&apos;den bu yana SAT, AP ve IB sınav hazırlığında öğrencilerin yanında.</p>
            </div>
            <div className="foot-col">
              <h4>Hizmetler</h4>
              <a href="#hizmetler">Digital SAT</a>
              <a href="#hizmetler">AP Hazırlık</a>
              <a href="#hizmetler">IB Matematik</a>
              <a href="#hizmetler">Danışmanlık</a>
            </div>
            <div className="foot-col">
              <h4>Platform</h4>
              <a href={SITE.studentPanel} target="_blank" rel="noopener">Öğrenci Paneli</a>
              <a href="#neden">Neden Biz</a>
            </div>
            <div className="foot-col">
              <h4>İletişim</h4>
              <a href={waLink} target="_blank" rel="noopener">WhatsApp</a>
              <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
            </div>
          </div>
          <div className="foot-bottom">© 2026 {SITE.name}. Tüm hakları saklıdır.</div>
        </div>
      </footer>

      <a className="fab" href={waLink} target="_blank" rel="noopener" aria-label="WhatsApp'tan yazın">
        <WhatsAppIcon size={30} />
      </a>
    </>
  );
}
