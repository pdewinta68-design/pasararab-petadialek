import { products, dialects, conversation } from './data.js';

const get = (id) => document.getElementById(id);
const add = (parent, tag, value) => {
  const node = document.createElement(tag);
  node.textContent = value;
  parent.append(node);
  return node;
};
const button = (parent, label, action) => {
  const node = add(parent, 'button', label);
  node.addEventListener('click', action);
  return node;
};
const arabic = (parent, value) => {
  const node = add(parent, 'span', value);
  node.lang = 'ar';
  node.dir = 'rtl';
  node.className = 'arabic';
};
const speak = (value, lang = 'ar-SA') => {
  const status = get('audio-status');
  status.textContent = '';
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    status.textContent = 'Peramban ini tidak menyediakan sintesis suara.';
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(value);
  utterance.lang = lang;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find((entry) => entry.lang === lang) || voices.find((entry) => entry.lang.startsWith('ar'));
  if (voice) utterance.voice = voice;
  utterance.onerror = (event) => {
    if (!['canceled', 'interrupted'].includes(event.error)) status.textContent = 'Suara Arab belum dapat diputar pada perangkat ini.';
  };
  speechSynthesis.speak(utterance);
};

let xp = 0;
try { xp = Math.max(0, Number(localStorage.getItem('souq-xp')) || 0); } catch {}
const updateXP = (points = 0) => {
  xp += points;
  get('xp').textContent = `${xp} XP`;
  if (points) {
    try { localStorage.setItem('souq-xp', String(xp)); } catch {}
  }
};
updateXP();

for (const name of ['market', 'dialect']) {
  get(`${name}-tab`).onclick = () => {
    for (const tab of ['market', 'dialect']) {
      get(tab).hidden = tab !== name;
      get(`${tab}-tab`).setAttribute('aria-pressed', String(tab === name));
    }
  };
}

const cart = new Map();
let discount = false;
const renderProducts = () => {
  const grid = get('products');
  grid.replaceChildren();
  const category = get('category').value;
  for (const product of products.filter((entry) => category === 'Semua' || entry.category === category)) {
    const card = add(grid, 'div', '');
    card.className = 'card';
    arabic(card, product.ar);
    add(card, 'strong', product.name);
    add(card, 'span', `${product.price} SAR`);
    button(card, 'Tambahkan', () => changeQuantity(product, 1));
  }
};
const renderCart = () => {
  const basket = get('basket');
  basket.replaceChildren();
  let subtotal = 0;
  for (const [product, quantity] of cart) {
    subtotal += product.price * quantity;
    const row = add(basket, 'div', '');
    row.className = 'basket-row';
    add(row, 'span', `${product.name} × ${quantity}`);
    button(row, '−', () => changeQuantity(product, -1)).setAttribute('aria-label', `Kurangi ${product.name}`);
    button(row, '+', () => changeQuantity(product, 1)).setAttribute('aria-label', `Tambah ${product.name}`);
  }
  if (!cart.size) add(basket, 'p', 'Keranjang kosong.');
  const total = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(discount ? subtotal * .9 : subtotal);
  get('total').textContent = `Total ${total} SAR`;
  get('deal').disabled = !cart.size || discount;
  get('checkout').disabled = !cart.size;
};
const changeQuantity = (product, delta) => {
  const quantity = (cart.get(product) || 0) + delta;
  if (quantity > 0) cart.set(product, quantity);
  else cart.delete(product);
  if (!cart.size) discount = false;
  get('transaction').textContent = discount ? 'Diskon 10% aktif.' : '';
  renderCart();
};
get('category').onchange = renderProducts;
get('deal').onclick = () => {
  discount = true;
  renderCart();
  get('transaction').textContent = 'Penjual menyetujui diskon 10%.';
};
get('checkout').onclick = () => {
  cart.clear();
  discount = false;
  renderCart();
  updateXP(25);
  get('transaction').textContent = 'Transaksi selesai. Anda memperoleh 25 XP.';
};
renderProducts();
renderCart();

const renderDialogue = () => {
  const dialogue = get('dialogue');
  dialogue.replaceChildren();
  for (const [role, phrase, meaning] of conversation) {
    const row = add(dialogue, 'div', '');
    row.className = 'line';
    const label = role === 'buyer' ? 'Pembeli' : 'Penjual';
    add(row, 'strong', get('role').value === role ? `${label} (Anda)` : label);
    arabic(row, phrase);
    add(row, 'span', meaning);
    button(row, 'Dengarkan', () => speak(phrase));
  }
};
get('role').onchange = renderDialogue;
renderDialogue();

let recorder;
let recordingURL;
get('record').onclick = async () => {
  const record = get('record');
  const status = get('record-status');
  if (recorder?.state === 'recording') {
    recorder.stop();
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    status.textContent = 'Perekaman memerlukan peramban yang kompatibel dan akses melalui HTTPS atau localhost.';
    return;
  }
  let stream;
  record.disabled = true;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recorder = new MediaRecorder(stream);
    const chunks = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
    let failed = false;
    recorder.onerror = () => {
      failed = true;
      stream.getTracks().forEach((track) => track.stop());
      record.textContent = 'Mulai merekam';
      status.textContent = 'Perekaman gagal.';
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      record.textContent = 'Mulai merekam';
      if (failed) return;
      if (!chunks.length) {
        status.textContent = 'Rekaman kosong. Coba rekam kembali.';
        return;
      }
      if (recordingURL) URL.revokeObjectURL(recordingURL);
      recordingURL = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
      get('playback').src = recordingURL;
      get('playback').hidden = false;
      status.textContent = 'Rekaman siap diputar.';
    };
    recorder.start();
    record.textContent = 'Hentikan rekaman';
    status.textContent = 'Sedang merekam.';
  } catch {
    stream?.getTracks().forEach((track) => track.stop());
    status.textContent = 'Mikrofon tidak dapat diakses. Periksa izin mikrofon.';
  } finally {
    record.disabled = false;
  }
};

const regionButtons = dialects.map((dialect) => button(get('regions'), dialect.name, () => renderRegion(dialect)));
function renderRegion(dialect) {
  regionButtons.forEach((control, index) => control.setAttribute('aria-pressed', String(dialects[index] === dialect)));
  const region = get('region');
  region.replaceChildren();
  add(region, 'h3', dialect.name);
  arabic(region, dialect.phrase);
  add(region, 'p', `${dialect.transliteration} · ${dialect.meaning}`);
  add(region, 'strong', 'Padanan Fusha ');
  arabic(region, dialect.fusha);
  const actions = add(region, 'div', '');
  actions.className = 'line';
  button(actions, 'Dengarkan ungkapan', () => speak(dialect.phrase, dialect.lang));
  button(actions, 'Dengarkan Fusha', () => speak(dialect.fusha));
  const vocabulary = add(region, 'p', 'Kosakata ');
  arabic(vocabulary, dialect.word);
  add(vocabulary, 'span', ` · ${dialect.translation} `);
  button(vocabulary, 'Dengarkan', () => speak(dialect.word, dialect.lang));
}
renderRegion(dialects[0]);

let questionIndex = 0;
let score = 0;
const quiz = dialects.filter((dialect) => dialect.quiz);
function renderQuestion() {
  const correct = quiz[questionIndex];
  const answers = get('answers');
  const next = get('next');
  get('quiz-counter').textContent = `Soal ${questionIndex + 1} dari ${quiz.length}`;
  get('question').textContent = correct.phrase;
  get('feedback').textContent = '';
  answers.replaceChildren();
  next.hidden = true;
  const choices = [correct, dialects[(questionIndex + 2) % dialects.length], dialects[(questionIndex + 4) % dialects.length]];
  choices.sort((first, second) => first.name.localeCompare(second.name, 'id'));
  for (const choice of choices) {
    button(answers, choice.name, () => {
      if (choice === correct) score += 1;
      for (const control of answers.children) control.disabled = true;
      get('feedback').textContent = choice === correct ? 'Tepat.' : `Jawaban yang sesuai untuk contoh ini ialah ${correct.name}.`;
      next.textContent = questionIndex + 1 === quiz.length ? 'Lihat hasil' : 'Soal berikutnya';
      next.hidden = false;
      next.focus();
    });
  }
}
get('next').onclick = () => {
  if (questionIndex === quiz.length) {
    questionIndex = 0;
    score = 0;
    renderQuestion();
    get('answers').firstElementChild?.focus();
    return;
  }
  questionIndex += 1;
  if (questionIndex < quiz.length) {
    renderQuestion();
    get('answers').firstElementChild?.focus();
    return;
  }
  updateXP(30);
  get('answers').replaceChildren();
  get('question').textContent = '';
  get('quiz-counter').textContent = 'Kuis selesai';
  get('feedback').textContent = `Skor ${score}/${quiz.length}. Anda memperoleh 30 XP.`;
  get('next').textContent = 'Ulangi kuis';
};
renderQuestion();
