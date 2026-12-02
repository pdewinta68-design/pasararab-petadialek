import { useEffect, useMemo, useRef, useState } from "react";
import { dialects, dialectQuiz, dialectNameById, products, type Dialect } from "./data";

type Page = "home" | "market" | "dialect";
type Cart = Record<string, number>;

const STORAGE_KEY = "souq-lahjah-progress-v1";

function readSavedXp(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { xp?: number };
    return typeof parsed.xp === "number" ? parsed.xp : 0;
  } catch {
    return 0;
  }
}

function speakArabic(text: string) {
  if (!("speechSynthesis" in window)) {
    window.alert("Browser ini belum mendukung fitur audio ucapan.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.82;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function App() {
  const [page, setPage] = useState<Page>("home");
  const [xp, setXp] = useState<number>(readSavedXp);
  const [selectedDialect, setSelectedDialect] = useState("egypt");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ xp }));
  }, [xp]);

  const addXp = (amount: number) => setXp((current) => current + amount);

  const activeDialect = dialects.find((item) => item.id === selectedDialect) ?? dialects[0];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")} aria-label="Kembali ke beranda">
          <span className="brand-mark">س</span>
          <span className="brand-copy">
            <strong>SOUQ <i>&</i> LAHJAH</strong>
            <small>ARABIC LEARNING ADVENTURE</small>
          </span>
        </button>
        <nav className="main-nav" aria-label="Navigasi utama">
          <button className={page === "home" ? "nav-link active" : "nav-link"} onClick={() => setPage("home")}>Beranda</button>
          <button className={page === "market" ? "nav-link active" : "nav-link"} onClick={() => setPage("market")}>Pasar Arab</button>
          <button className={page === "dialect" ? "nav-link active" : "nav-link"} onClick={() => setPage("dialect")}>Peta Dialek</button>
        </nav>
        <div className="xp-pill"><span>✦</span><b>{xp} XP</b></div>
      </header>

      <main>
        {page === "home" && <HomePage xp={xp} onOpen={setPage} />}
        {page === "market" && <MarketPage onBack={() => setPage("home")} onEarn={addXp} />}
        {page === "dialect" && (
          <DialectPage
            selected={selectedDialect}
            onSelect={setSelectedDialect}
            activeDialect={activeDialect}
            onEarn={addXp}
            onBack={() => setPage("home")}
          />
        )}
      </main>

      <footer className="footer">
        <span>سُوقٌ وَرِحْلَةٌ فِي اللَّهَجَاتِ</span>
        <span>Belajar bahasa Arab melalui pengalaman sehari-hari.</span>
      </footer>
    </div>
  );
}

function HomePage({ xp, onOpen }: { xp: number; onOpen: (page: Page) => void }) {
  return (
    <div className="home-page page-wrap">
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> RUANG BELAJAR INTERAKTIF</div>
          <h1>Jelajahi dunia Arab,<br /><em>kata demi kata.</em></h1>
          <p>Belajar bahasa Arab lewat pengalaman berbelanja di pasar dan mengenal ragam dialek dari berbagai wilayah.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onOpen("market")}>Mulai petualangan <span>↗</span></button>
            <button className="btn btn-ghost" onClick={() => onOpen("dialect")}>Jelajahi dialek</button>
          </div>
          <div className="hero-footnote"><span>✦</span> Materi interaktif • Kosakata • Percakapan • Audio</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-disc" />
          <div className="arch arch-one" />
          <div className="arch arch-two" />
          <div className="palm palm-one"><i /><b /><span /></div>
          <div className="palm palm-two"><i /><b /><span /></div>
          <div className="market-cart">🧺</div>
          <div className="floating-tag tag-arabic">مَرْحَبًا</div>
          <div className="floating-tag tag-small">أَهْلًا وَسَهْلًا</div>
          <div className="hero-ground" />
        </div>
      </section>

      <section className="welcome-row">
        <div>
          <div className="section-kicker">PILIH MISI BELAJARMU</div>
          <h2>Dua pengalaman, satu perjalanan.</h2>
          <p className="section-subtitle">Pilih salah satu dunia untuk mulai berlatih.</p>
        </div>
        <div className="progress-card">
          <span className="progress-icon">✦</span>
          <div><small>PROGRES BELAJARMU</small><strong>{xp} <small>XP terkumpul</small></strong></div>
          <div className="progress-track"><span style={{ width: `${Math.min(100, (xp % 250) / 250 * 100)}%` }} /></div>
        </div>
      </section>

      <section className="module-grid">
        <button className="module-card market-card" onClick={() => onOpen("market")}>
          <div className="module-visual market-visual">
            <div className="visual-sun" />
            <div className="shop-roof"><span /><span /><span /><span /><span /><span /></div>
            <div className="shop-window">
              <div className="shopkeeper">🧔🏻</div>
              <div className="shop-counter"><span>🍎</span><span>🍊</span><span>🥖</span><span>🧺</span></div>
            </div>
            <div className="visual-sticker">السُّوق</div>
          </div>
          <div className="module-info">
            <div><span className="module-number">01 / SIMULASI</span><h3>Pasar Arab</h3><p>Belanja, bertanya harga, dan berlatih tawar-menawar dalam bahasa Arab.</p></div>
            <span className="module-arrow">↗</span>
          </div>
          <div className="module-tags"><span>مُفْرَدَات</span><span>PERCAKAPAN</span><span>ISTIMA'</span></div>
        </button>

        <button className="module-card dialect-card" onClick={() => onOpen("dialect")}>
          <div className="module-visual dialect-visual">
            <div className="map-orbit orbit-a" /><div className="map-orbit orbit-b" />
            <div className="mini-map">
              <span className="map-piece p1" /><span className="map-piece p2" /><span className="map-piece p3" />
              <span className="map-piece p4" /><span className="map-piece p5" /><span className="map-piece p6" />
            </div>
            <div className="dialect-bubble bubble-one">إِزَّيَّك؟</div>
            <div className="dialect-bubble bubble-two">كِيفَك؟</div>
            <div className="visual-sticker">اللَّهَجَات</div>
          </div>
          <div className="module-info">
            <div><span className="module-number">02 / EKSPLORASI</span><h3>Peta Dialek</h3><p>Kenali variasi bahasa Arab, kosakata khas, dan perbedaan dengan Fusha.</p></div>
            <span className="module-arrow">↗</span>
          </div>
          <div className="module-tags"><span>خَرِيطَة</span><span>LAHJAH</span><span>LATIHAN AUDIO</span></div>
        </button>
      </section>

      <section className="learning-note">
        <span className="note-icon">✧</span>
        <div><strong>Belajar dengan konteks nyata</strong><p>Setiap misi mengajakmu memahami ungkapan, mendengarkan pelafalan, dan mencoba menggunakan bahasa Arab dalam situasi sederhana.</p></div>
      </section>
    </div>
  );
}

function MarketPage({ onBack, onEarn }: { onBack: () => void; onEarn: (amount: number) => void }) {
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [cart, setCart] = useState<Cart>({});
  const [category, setCategory] = useState("Semua");
  const [discount, setDiscount] = useState(false);
  const [receipt, setReceipt] = useState(false);
  const [earned, setEarned] = useState(false);
  const [showDialogue, setShowDialogue] = useState(true);

  const visibleProducts = products.filter((product) => category === "Semua" || product.category === category);
  const cartItems = products.filter((product) => cart[product.id]);
  const itemCount = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);
  const total = discount ? Math.round(subtotal * 0.9) : subtotal;
  const chosen = cartItems[0];

  const changeQty = (id: string, amount: number) => {
    setCart((current) => {
      const next = { ...current, [id]: Math.max(0, (current[id] ?? 0) + amount) };
      if (next[id] === 0) delete next[id];
      return next;
    });
    setReceipt(false);
  };

  const completePurchase = () => {
    if (!itemCount) return;
    setReceipt(true);
    if (!earned) {
      onEarn(25);
      setEarned(true);
    }
  };

  const dialogue = role === "buyer"
    ? chosen
      ? discount
        ? { speaker: "PEMBELI", arabic: "هَلْ يُمْكِنُ تَخْفِيضُ السِّعْرِ؟", translation: "Bisakah harganya dikurangi?", second: "حَسَنًا، خَصْمٌ عَشَرَةٌ بِالْمِئَةِ.", secondTranslation: "Baik, diskon sepuluh persen." }
        : { speaker: "PEMBELI", arabic: `أُرِيدُ ${chosen.arabic}، مِنْ فَضْلِكَ.`, translation: `Saya ingin ${chosen.name.toLowerCase()}, tolong.`, second: "كَمِ السِّعْرُ؟", secondTranslation: "Berapa harganya?" }
      : { speaker: "PENJUAL", arabic: "مَرْحَبًا! تَفَضَّلْ، مَاذَا تُرِيدُ؟", translation: "Selamat datang! Silakan, apa yang kamu inginkan?", second: "أَهْلًا وَسَهْلًا", secondTranslation: "Selamat datang." }
    : chosen
      ? discount
        ? { speaker: "PEMBELI", arabic: "هَلْ يُمْكِنُ تَخْفِيضُ السِّعْرِ؟", translation: "Bisakah harganya dikurangi?", second: "بِكُلِّ سُرُورٍ، خَصْمٌ عَشَرَةٌ بِالْمِئَةِ.", secondTranslation: "Tentu, diskon sepuluh persen." }
        : { speaker: "PENJUAL", arabic: `تَفَضَّلْ، هَذَا ${chosen.arabic}.`, translation: `Silakan, ini ${chosen.name.toLowerCase()}.`, second: `السِّعْرُ ${chosen.price} رِيَالَاتٍ.`, secondTranslation: `Harganya ${chosen.price} riyal.` }
      : { speaker: "PENJUAL", arabic: "مَرْحَبًا بِكَ فِي سُوقِنَا!", translation: "Selamat datang di pasar kami!", second: "مَاذَا تُرِيدُ؟", secondTranslation: "Apa yang kamu inginkan?" };

  return (
    <div className="page-wrap module-page">
      <div className="page-heading">
        <button className="back-link" onClick={onBack}>← Kembali ke beranda</button>
        <div className="page-heading-row">
          <div><div className="section-kicker">MISI 01 • BERBELANJA</div><h1>Pasar Arab <span className="arabic-heading">السُّوقُ الْعَرَبِيُّ</span></h1><p>Temukan barang, tanyakan harga, lalu selesaikan transaksi menggunakan bahasa Arab.</p></div>
          <div className="mission-badge"><span>✦</span><div><small>HADIAH MISI</small><b>+25 XP</b></div></div>
        </div>
      </div>

      <section className="market-banner">
        <div className="market-banner-copy">
          <span className="banner-label">أَهْلًا وَسَهْلًا • AHLAN WA SAHLAN</span>
          <h2>Selamat datang<br />di pasar tradisional!</h2>
          <p>Pilih peranmu, amati barang dagangan, dan mulai percakapan.</p>
          <div className="role-switch">
            <button className={role === "buyer" ? "selected" : ""} onClick={() => setRole("buyer")}>🧺 Saya pembeli</button>
            <button className={role === "seller" ? "selected" : ""} onClick={() => setRole("seller")}>🏪 Saya penjual</button>
          </div>
        </div>
        <div className="market-scene" aria-label="Ilustrasi kios pasar Arab">
          <div className="scene-wall" />
          <div className="scene-awning"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="scene-sign">السُّوق</div>
          <div className="scene-shopkeeper"><span>🧔🏽</span><small>التَّاجِر</small></div>
          <div className="scene-shelf"><span>🍎</span><span>🍊</span><span>🍌</span><span>🫒</span><span>🥖</span></div>
          <div className="scene-crates"><span>خُضْرَوَات</span><span>فَوَاكِه</span><span>مَأْكُولَات</span></div>
          <div className="scene-floor" />
          <div className="scene-lantern">✧</div>
        </div>
      </section>

      <div className="market-content-grid">
        <section className="product-section">
          <div className="content-title-row"><div><div className="section-kicker">PILIH BARANG</div><h2>Barang dagangan</h2></div><span className="item-count">{itemCount} barang dipilih</span></div>
          <div className="filter-tabs">
            {["Semua", "Buah", "Sayur", "Makanan", "Minuman"].map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-art product-${product.id}`}><span>{product.emoji}</span><small>{product.category}</small></div>
                <div className="product-meta"><div><strong>{product.name}</strong><span className="arabic-word" lang="ar" dir="rtl">{product.arabic}</span><small>{product.latin}</small></div><b>{product.price} <small>ريال</small></b></div>
                <button className="add-button" onClick={() => changeQty(product.id, 1)}>+ Tambah ke keranjang</button>
              </article>
            ))}
          </div>
        </section>

        <aside className="market-side">
          <section className="basket-card">
            <div className="side-card-head"><div><span className="side-icon">🧺</span><div><h3>Keranjang belanja</h3><small>سَلَّةُ الْمُشْتَرَيَات</small></div></div><span className="basket-count">{itemCount}</span></div>
            {cartItems.length === 0 ? <div className="empty-basket"><span>🛍️</span><strong>Keranjang masih kosong</strong><p>Pilih barang dari kios untuk memulai misi belanja.</p></div> : (
              <div className="basket-list">
                {cartItems.map((item) => (
                  <div className="basket-item" key={item.id}>
                    <span className="basket-emoji">{item.emoji}</span><div className="basket-item-name"><strong>{item.name}</strong><small>{item.price} ر.س / item</small></div>
                    <div className="qty-control"><button onClick={() => changeQty(item.id, -1)} aria-label={`Kurangi ${item.name}`}>−</button><b>{cart[item.id]}</b><button onClick={() => changeQty(item.id, 1)} aria-label={`Tambah ${item.name}`}>+</button></div>
                  </div>
                ))}
              </div>
            )}
            <div className="total-lines"><div><span>Subtotal</span><b>{subtotal} ريال</b></div>{discount && <div className="discount-line"><span>Diskon tawar-menawar (10%)</span><b>−{subtotal - total} ريال</b></div>}<div className="grand-total"><span>Total</span><strong>{total} ريال</strong></div></div>
            <button className="bargain-button" disabled={!itemCount} onClick={() => setDiscount((value) => !value)}>{discount ? "Batalkan tawaran" : "↔ Coba tawar harga (−10%)"}</button>
            <button className="btn btn-primary checkout-button" disabled={!itemCount} onClick={completePurchase}>Selesaikan transaksi <span>→</span></button>
            {receipt && <div className="receipt-success"><span>✓</span><div><strong>Transaksi berhasil!</strong><small>{earned ? "Misi belanja selesai. XP tersimpan." : "Kamu mendapat 25 XP."}</small></div></div>}
          </section>

          <section className="dialogue-card">
            <div className="dialogue-title"><div><div className="section-kicker">LATIHAN HIWAR</div><h3>Percakapan di pasar</h3></div><button className="sound-round" onClick={() => speakArabic(dialogue.arabic + " " + dialogue.second)} aria-label="Dengarkan percakapan">♫</button></div>
            <div className="dialogue-line"><small>{dialogue.speaker}</small><p className="arabic-dialogue" dir="rtl" lang="ar">{dialogue.arabic}</p><span>{dialogue.translation}</span></div>
            <div className="dialogue-line second-line"><small>{role === "buyer" ? "PENJUAL" : "PEMBELI"}</small><p className="arabic-dialogue" dir="rtl" lang="ar">{dialogue.second}</p><span>{dialogue.secondTranslation}</span></div>
            <button className="text-action" onClick={() => setShowDialogue((value) => !value)}>{showDialogue ? "Sembunyikan catatan" : "Lihat catatan"} <span>⌄</span></button>
            {showDialogue && <div className="dialogue-tip"><b>Ungkapan penting</b><p><span lang="ar" dir="rtl">مِنْ فَضْلِكَ</span> <i>(min faḍlik)</i> berarti “tolong”. Gunakan ungkapan ini saat meminta sesuatu dengan sopan.</p></div>}
          </section>
          <VoiceRecorder />
        </aside>
      </div>
    </div>
  );
}

function VoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [message, setMessage] = useState("Rekam latihan pengucapanmu.");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const toggleRecording = async () => {
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      setMessage("Rekaman selesai. Dengarkan kembali suaramu.");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setMessage("Perekaman tidak didukung browser ini. Coba gunakan Chrome atau Edge.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (event) => { if (event.data.size > 0) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };
      recorder.start();
      setRecording(true);
      setMessage("Sedang merekam… ucapkan kalimat bahasa Arab.");
    } catch {
      setMessage("Izin mikrofon belum diberikan. Aktifkan akses mikrofon pada browser.");
    }
  };

  return (
    <section className="recorder-card">
      <div className="recorder-icon">🎙️</div>
      <div className="recorder-copy"><strong>Latihan kalam</strong><p>{message}</p></div>
      <button className={recording ? "record-button recording" : "record-button"} onClick={toggleRecording}>{recording ? "■ Stop" : "● Rekam"}</button>
      {audioUrl && <audio className="audio-playback" controls src={audioUrl}>Browser tidak mendukung audio.</audio>}
    </section>
  );
}

function DialectPage({
  selected, onSelect, activeDialect, onEarn, onBack
}: {
  selected: string;
  onSelect: (id: string) => void;
  activeDialect: Dialect;
  onEarn: (amount: number) => void;
  onBack: () => void;
}) {
  const [quizIndex, setQuizIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [quizDone, setQuizDone] = useState(false);
  const [score, setScore] = useState(0);
  const [earned, setEarned] = useState(false);
  const quiz = dialectQuiz[quizIndex];

  const selectAnswer = (choice: string) => {
    if (answer) return;
    setAnswer(choice);
    if (dialectNameById[quiz.answer] === choice) {
      setScore((value) => value + 1);
    }
  };

  const nextQuestion = () => {
    if (quizIndex === dialectQuiz.length - 1) {
      setQuizDone(true);
      if (!earned) {
        onEarn(30);
        setEarned(true);
      }
    } else {
      setQuizIndex((value) => value + 1);
      setAnswer("");
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setAnswer("");
    setQuizDone(false);
    setScore(0);
    setEarned(false);
  };

  return (
    <div className="page-wrap module-page dialect-page">
      <div className="page-heading">
        <button className="back-link" onClick={onBack}>← Kembali ke beranda</button>
        <div className="page-heading-row">
          <div><div className="section-kicker">MISI 02 • EKSPLORASI BAHASA</div><h1>Peta Dialek <span className="arabic-heading">خَرِيطَةُ اللَّهَجَات</span></h1><p>Jelajahi wilayah penutur bahasa Arab dan temukan ungkapan khas setiap dialek.</p></div>
          <div className="mission-badge"><span>✦</span><div><small>HADIAH LATIHAN</small><b>+30 XP</b></div></div>
        </div>
      </div>

      <section className="dialect-intro">
        <div><span className="banner-label">اِسْتَكْشِفِ اللَّهَجَاتِ الْعَرَبِيَّةَ</span><h2>Satu bahasa,<br /><em>banyak ragam tutur.</em></h2><p>Bahasa Arab memiliki variasi dialek yang berkembang di berbagai kawasan. Pilih wilayah pada peta untuk mengenal contoh ungkapan dan kosakatanya.</p></div>
        <div className="dialect-stat"><span>7</span><small>RAGAM DIALEK<br />UNTUK DIJELAJAHI</small><div className="stat-decoration">ع ر ب</div></div>
      </section>

      <section className="map-section">
        <div className="content-title-row"><div><div className="section-kicker">INTERACTIVE MAP</div><h2>Peta persebaran dialek</h2></div><span className="map-hint">Pilih area berwarna pada peta</span></div>
        <div className="map-layout">
          <div className="map-card">
            <DialectMap selected={selected} onSelect={onSelect} />
            <div className="map-caption"><span className="map-legend-dot" /> Peta skematik untuk pembelajaran, bukan batas linguistik resmi.</div>
          </div>
          <div className="dialect-detail" style={{ borderTopColor: activeDialect.color }}>
            <div className="detail-topline"><span className="detail-region">{activeDialect.region}</span><span className="detail-pin" style={{ background: activeDialect.color }}>✦</span></div>
            <h3>{activeDialect.name}</h3>
            <p className="detail-countries">{activeDialect.countries}</p>
            <div className="phrase-box">
              <small>CONTOH UNGKAPAN</small>
              <p className="big-arabic" dir="rtl" lang="ar">{activeDialect.greeting}</p>
              <strong>{activeDialect.transliteration}</strong>
              <span>{activeDialect.meaning}</span>
              <button className="listen-link" onClick={() => speakArabic(activeDialect.greeting)}>♫ Dengarkan pelafalan</button>
            </div>
            <div className="comparison-box">
              <small>BAHASA ARAB FUSHA</small>
              <p dir="rtl" lang="ar">{activeDialect.fusha}</p>
              <span>{activeDialect.fushaMeaning}</span>
            </div>
            <p className="dialect-note">{activeDialect.note}</p>
          </div>
        </div>
        <div className="dialect-selector">
          {dialects.map((item) => <button key={item.id} className={selected === item.id ? "active" : ""} onClick={() => onSelect(item.id)}><span style={{ background: item.color }} />{item.name.replace("Dialek ", "")}</button>)}
        </div>
      </section>

      <section className="vocab-section">
        <div className="content-title-row"><div><div className="section-kicker">KOSAKATA KHAS</div><h2>Kenali ungkapan sehari-hari</h2></div><span className="detail-region">{activeDialect.name}</span></div>
        <div className="vocab-grid">
          {activeDialect.words.map((word, index) => (
            <button className="vocab-card" key={`${activeDialect.id}-${word.arabic}`} onClick={() => speakArabic(word.arabic)}>
              <span className="vocab-index">0{index + 1}</span><strong lang="ar" dir="rtl">{word.arabic}</strong><span className="vocab-latin">{word.latin}</span><small>{word.meaning}</small><span className="vocab-audio">♫</span>
            </button>
          ))}
        </div>
      </section>

      <section className="quiz-section">
        <div className="quiz-copy"><div className="section-kicker">UJI PEMAHAMAN</div><h2>Tebak asal dialeknya!</h2><p>Dengarkan atau baca ungkapan, lalu pilih wilayah asalnya.</p><div className="quiz-progress"><span style={{ width: `${quizDone ? 100 : (quizIndex + 1) / dialectQuiz.length * 100}%` }} /></div><small>{quizDone ? "Latihan selesai" : `PERTANYAAN ${quizIndex + 1} DARI ${dialectQuiz.length}`}</small></div>
        <div className="quiz-card">
          {quizDone ? (
            <div className="quiz-result"><span className="result-star">✦</span><h3>Latihan selesai!</h3><p>Skormu: <strong>{score} / {dialectQuiz.length}</strong></p><small>Kamu memperoleh 30 XP untuk menyelesaikan latihan.</small><button className="btn btn-primary" onClick={restartQuiz}>Ulangi latihan</button></div>
          ) : (
            <>
              <div className="quiz-prompt"><span>UNGKAPAN DIALek</span><button className="sound-round" onClick={() => speakArabic(quiz.phrase)}>♫</button></div>
              <p className="quiz-arabic" lang="ar" dir="rtl">{quiz.phrase}</p>
              <div className="quiz-options">
                {quiz.options.map((option) => {
                  const isCorrect = dialectNameById[quiz.answer] === option;
                  const isChosen = answer === option;
                  return <button key={option} className={answer ? (isCorrect ? "correct" : isChosen ? "wrong" : "") : ""} onClick={() => selectAnswer(option)} disabled={Boolean(answer)}>{option}{answer && isCorrect && <span>✓</span>}{answer && isChosen && !isCorrect && <span>×</span>}</button>;
                })}
              </div>
              {answer && <div className={dialectNameById[quiz.answer] === answer ? "quiz-feedback good" : "quiz-feedback bad"}>{dialectNameById[quiz.answer] === answer ? "Tepat! Jawabanmu benar." : `Belum tepat. Ungkapan ini berasal dari dialek ${dialectNameById[quiz.answer]}.`}</div>}
              <button className="btn btn-primary quiz-next" disabled={!answer} onClick={nextQuestion}>{quizIndex === dialectQuiz.length - 1 ? "Lihat hasil" : "Pertanyaan berikutnya"} <span>→</span></button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function DialectMap({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const regions = [
    { id: "maghreb", d: "M75 115 L160 76 L284 87 L342 135 L324 221 L250 259 L139 238 L76 190 Z", label: "MAGHRIB", x: 203, y: 165 },
    { id: "egypt", d: "M351 132 L442 126 L469 207 L422 252 L354 218 Z", label: "MESIR", x: 408, y: 187 },
    { id: "sudan", d: "M357 232 L457 245 L489 350 L414 380 L350 316 Z", label: "SUDAN", x: 418, y: 305 },
    { id: "levant", d: "M470 100 L553 89 L600 150 L567 224 L492 211 L465 162 Z", label: "SYAM", x: 531, y: 157 },
    { id: "iraq", d: "M586 96 L696 112 L717 222 L630 253 L577 185 Z", label: "IRAK", x: 652, y: 169 },
    { id: "gulf", d: "M638 245 L785 232 L837 296 L768 344 L650 322 L614 280 Z", label: "TELUK", x: 727, y: 291 },
    { id: "yemen", d: "M585 326 L644 319 L686 361 L635 393 L580 370 Z", label: "YAMAN", x: 630, y: 361 }
  ];
  return (
    <svg className="dialect-map-svg" viewBox="0 0 900 450" role="img" aria-label="Peta skematik wilayah dialek bahasa Arab">
      <defs>
        <pattern id="seaDots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#b8d5d0" opacity=".45" /></pattern>
      </defs>
      <rect width="900" height="450" rx="22" fill="#dcefeb" />
      <rect width="900" height="450" rx="22" fill="url(#seaDots)" />
      <path d="M45 55 L200 38 L323 54 L387 36 L473 52 L560 34 L651 50 L778 32 L866 75 L870 397 L777 423 L670 414 L577 426 L469 409 L354 430 L235 407 L122 423 L37 355 Z" fill="#f5ead4" stroke="#e1d4b9" strokeWidth="4" />
      <path d="M35 285 Q150 270 248 295 T430 284 T620 295 T875 278" fill="none" stroke="#e3d6c2" strokeWidth="2" strokeDasharray="7 9" />
      {regions.map((region, index) => {
        const color = dialects.find((d) => d.id === region.id)?.color ?? "#d6ad52";
        const active = selected === region.id;
        return (
          <g key={`${region.id}-${index}`} onClick={() => onSelect(region.id)} className="map-region" role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelect(region.id); }}>
            <path d={region.d} fill={color} stroke={active ? "#263e3a" : "#fffaf0"} strokeWidth={active ? 7 : 4} opacity={active ? 1 : .86} />
            <text x={region.x} y={region.y} textAnchor="middle" className={active ? "map-region-label active" : "map-region-label"}>{region.label}</text>
          </g>
        );
      })}
      <path d="M345 218 Q328 246 342 271 L326 294" stroke="#b8a58a" strokeWidth="3" fill="none" strokeDasharray="5 6" />
      <path d="M555 223 Q568 255 600 270" stroke="#b8a58a" strokeWidth="3" fill="none" strokeDasharray="5 6" />
      <text x="190" y="350" className="map-sea-label">SAHARA</text>
      <text x="518" y="62" className="map-sea-label">LAUT TENGAH</text>
      <text x="765" y="178" className="map-sea-label">TELUK PERSIA</text>
      <text x="95" y="420" className="map-small-note">AFRIKA UTARA</text>
      <text x="690" y="420" className="map-small-note">SEMENANJUNG ARAB</text>
    </svg>
  );
}

export default App;