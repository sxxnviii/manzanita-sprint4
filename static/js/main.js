/* ── PAGE ROUTER ── */
const PAGES = ['home','services','request','schedule','about','team','gallery','faq','contact',
  'svc-transitional','svc-meal','svc-telehealth','svc-companionship','svc-medicines',
  'svc-hygiene','svc-daily','svc-daycare',
  'account','payment','video','search'];

function go(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + id);
  if (el) { el.classList.add('active'); window.scrollTo(0,0); closeAllDd(); }
}
function goSvc(id) { go('svc-' + id); }

function closeAllDd() {
  document.querySelectorAll('.dd').forEach(d => d.style.display = '');
}

/* ── SEARCH ── */
const SEARCH_INDEX = [
  { title:'Transitional Care', desc:'Post-hospital recovery, wound care, medication management', page:'svc-transitional', tags:'hospital rehab discharge nursing wound' },
  { title:'Meal Preparation', desc:'Diabetic, heart-healthy, allergy-sensitive cooking', page:'svc-meal', tags:'food diet nutrition cooking diabetic' },
  { title:'Telehealth Care', desc:'HIPAA video consultations with registered nurses', page:'svc-telehealth', tags:'video call nurse online remote' },
  { title:'Companionship', desc:'Social engagement, games, walks, emotional support', page:'svc-companionship', tags:'lonely social friend activities games' },
  { title:'Medicines Delivery', desc:'Same-day prescription pickup and delivery', page:'svc-medicines', tags:'pharmacy prescription pills drugs medication' },
  { title:'Personal Hygiene', desc:'Bathing, grooming, dressing assistance', page:'svc-hygiene', tags:'bath shower grooming dressing hygiene' },
  { title:'Daily Activities', desc:'Housekeeping, errands, grocery, transportation', page:'svc-daily', tags:'cleaning laundry errands grocery transport' },
  { title:'Adult Day Care', desc:'Flexible hourly or full-day supervised programs', page:'svc-daycare', tags:'hourly supervision day respite' },
  { title:'Schedule a Visit', desc:'Book a time slot with a caregiver', page:'schedule', tags:'book appointment time slot calendar' },
  { title:'Request Service', desc:'Submit a service request form', page:'request', tags:'request contact form help' },
  { title:'Our Team', desc:'Meet our nurses, caregivers, and coordinators', page:'team', tags:'staff doctor nurse caregiver team' },
  { title:'About Us', desc:'Our story, mission, and values', page:'about', tags:'history mission values company' },
  { title:'FAQ', desc:'Common questions about services and costs', page:'faq', tags:'question answer insurance medicare cost' },
  { title:'Contact Us', desc:'Phone, email, and address', page:'contact', tags:'phone email address location map' },
  { title:'Photo Gallery', desc:'See our team and patients in action', page:'gallery', tags:'photos pictures images' },
  { title:'Patient Portal', desc:'Login to manage your care appointments', page:'account', tags:'login account portal patient' },
  { title:'Pay Your Bill', desc:'Online payment for services', page:'payment', tags:'billing invoice pay credit card' },
  { title:'Welcome Video', desc:'Watch our introduction video', page:'video', tags:'video tour watch intro' },
];

function doSearch(q) {
  if (!q || q.trim().length < 2) return;
  q = q.toLowerCase().trim();
  const results = SEARCH_INDEX.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.desc.toLowerCase().includes(q) ||
    item.tags.toLowerCase().includes(q)
  );
  renderSearchResults(q, results);
  go('search');
}

function renderSearchResults(q, results) {
  const box = document.getElementById('search-results');
  const hdr = document.getElementById('search-hdr');
  hdr.textContent = results.length
    ? `${results.length} result${results.length>1?'s':''} for "${q}"`
    : `No results found for "${q}"`;
  if (!results.length) {
    box.innerHTML = `<div class="srch-empty"><div style="font-size:3rem;margin-bottom:12px;">🔍</div><p>Try searching for a service, condition, or topic like "nursing", "diabetes", or "schedule".</p></div>`;
    return;
  }
  box.innerHTML = results.map(r => `
    <div class="srch-card" onclick="go('${r.page}')">
      <div class="srch-title">${r.title}</div>
      <div class="srch-desc">${r.desc}</div>
      <div class="srch-go">View →</div>
    </div>
  `).join('');
}

/* ── SCHEDULE ── */
function pickSlot(btn) {
  document.querySelectorAll('.slot').forEach(s => s.classList.remove('selected'));
  btn.classList.add('selected');
}
function confirmBooking() {
  const date = document.getElementById('book-date').value;
  const slot = document.querySelector('.slot.selected');
  const svc = document.getElementById('book-svc').value;
  if (!date || !slot || !svc) { alert('Please select a service, date, and time slot.'); return; }
  document.getElementById('conf-date').textContent = new Date(date+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  document.getElementById('conf-time').textContent = slot.textContent;
  document.getElementById('conf-svc').textContent = svc;
  show('booking-conf');
}

/* ── HELPERS ── */
function show(id) { const el = document.getElementById(id); if(el) el.style.display='block'; }
function hide(id) { const el = document.getElementById(id); if(el) el.style.display='none'; }
function togFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}
function togDetail(btn) {
  const card = btn.closest('.svc-card');
  const isOpen = card.classList.contains('open');
  card.classList.toggle('open', !isOpen);
  btn.textContent = isOpen ? '+ Details' : '− Details';
}
function selGal(btn) {
  document.querySelectorAll('.gal-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
function svcSubmit(id) { show(id); }

/* ── VIDEO PLAYER ── */
let vidPlaying = false, vidTime = 0, vidDuration = 204, vidVol = 0.8, vidSpeed = 1;
let vidInterval = null;
const SCENES = [
  { at:0,  bg:'linear-gradient(135deg,#0B2545,#163A6E)', title:'Welcome to Manzanita Health Care', sub:'Bay Area\'s Most Trusted Home Health Agency', img:'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=700&q=80' },
  { at:40, bg:'linear-gradient(135deg,#00796B,#00574B)', title:'Our Mission', sub:'Compassionate, Expert Care — Right at Home', img:'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=700&q=80' },
  { at:80, bg:'linear-gradient(135deg,#1565C0,#0D47A1)', title:'Our Services', sub:'8 Specialized Home Health Programs for Every Need', img:'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80' },
  { at:130,bg:'linear-gradient(135deg,#4A148C,#6A1B9A)', title:'Our Project Team', sub:'Stefanie Cruz · Saanvi Raghavendra · Alex Zhong', img:'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&q=80', extra:'Dr. Maria Santos RN · Rosa Hernandez CNA · David Kim PT' },
  { at:170,bg:'linear-gradient(135deg,#BF360C,#E64A19)', title:'Get Started Today', sub:'Free In-Home Assessment · Call (415) 823-4400', img:'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=700&q=80' },
];
function getScene(t) { let s=SCENES[0]; for(const sc of SCENES) if(t>=sc.at) s=sc; return s; }
function updateVidUI() {
  const scene = getScene(vidTime);
  const sceneIdx = SCENES.indexOf(scene);
  const pct = (vidTime/vidDuration)*100;
  const el = id => document.getElementById(id);
  if(el('vid-bg')) el('vid-bg').style.background = scene.bg;
  if(el('vid-img')) { el('vid-img').src = scene.img; }
  if(el('vid-title')) el('vid-title').textContent = scene.title;
  if(el('vid-sub')) el('vid-sub').textContent = scene.sub;
  if(el('vid-extra')) { el('vid-extra').textContent = scene.extra || ''; el('vid-extra').style.display = scene.extra ? 'block' : 'none'; }
  if(el('vid-prog')) el('vid-prog').value = pct;
  if(el('vid-cur')) el('vid-cur').textContent = fmt(vidTime);
  if(el('vid-dur')) el('vid-dur').textContent = fmt(vidDuration);
  if(el('vid-play-icon')) el('vid-play-icon').textContent = vidPlaying ? '⏸' : '▶';
  narrateScene(sceneIdx);
}
function fmt(s) { return Math.floor(s/60)+':'+(Math.floor(s%60)+'').padStart(2,'0'); }
function togglePlay() {
  vidPlaying = !vidPlaying;
  if(vidPlaying) {
    vidInterval = setInterval(() => {
      vidTime = Math.min(vidTime + vidSpeed, vidDuration);
      updateVidUI();
      if(vidTime >= vidDuration) { vidPlaying=false; clearInterval(vidInterval); }
    }, 1000);
  } else { clearInterval(vidInterval); }
  updateVidUI();
}
function skipVid(s) { vidTime = Math.max(0, Math.min(vidDuration, vidTime+s)); updateVidUI(); }
function seekVid(v) { vidTime = (v/100)*vidDuration; updateVidUI(); }
function setSpeed(s) { vidSpeed=parseFloat(s); }
function jumpChapter(t) { vidTime=t; updateVidUI(); }

/* ── PATIENT PORTAL ── */
function portalLogin() {
  const id = document.getElementById('pt-id').value.trim();
  const pw = document.getElementById('pt-pw').value.trim();
  let valid = true;
  document.getElementById('err-ptid').style.display = (!id) ? 'block' : 'none';
  document.getElementById('err-ptpw').style.display = (!pw) ? 'block' : 'none';
  if (!id || !pw) return;
  if(id==='MHC-2024-00142' && pw==='Demo@Manzanita1') {
    hide('portal-login'); hide('portal-tabs'); show('portal-dash');
  } else {
    document.getElementById('portal-err').style.display='block';
  }
}
function portalLogout() {
  hide('portal-dash'); show('portal-tabs'); show('portal-login');
  document.getElementById('portal-err').style.display='none';
  document.getElementById('err-ptid').style.display='none';
  document.getElementById('err-ptpw').style.display='none';
  document.getElementById('pt-id').value='';
  document.getElementById('pt-pw').value='';
}
function switchPortalTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('portal-login').style.display = isLogin ? 'block' : 'none';
  document.getElementById('portal-register').style.display = isLogin ? 'none' : 'block';
  document.getElementById('tab-login').style.background = isLogin ? 'var(--navy)' : 'white';
  document.getElementById('tab-login').style.color = isLogin ? 'white' : 'var(--mid)';
  document.getElementById('tab-register').style.background = isLogin ? 'white' : 'var(--navy)';
  document.getElementById('tab-register').style.color = isLogin ? 'var(--mid)' : 'white';
}

function registerAccount() {
  const f = v => document.getElementById(v).value.trim();
  const e = (id, show) => document.getElementById(id).style.display = show ? 'block' : 'none';
  let ok = true;
  if (!f('reg-first'))  { e('err-reg-first',true); ok=false; } else e('err-reg-first',false);
  if (!f('reg-last'))   { e('err-reg-last',true);  ok=false; } else e('err-reg-last',false);
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRx.test(f('reg-email'))) { e('err-reg-email',true); ok=false; } else e('err-reg-email',false);
  if (!f('reg-phone'))  { e('err-reg-phone',true); ok=false; } else e('err-reg-phone',false);
  if (!f('reg-dob'))    { e('err-reg-dob',true);   ok=false; } else e('err-reg-dob',false);
  if (f('reg-pw').length < 8) { e('err-reg-pw',true); ok=false; } else e('err-reg-pw',false);
  if (f('reg-pw') !== f('reg-pw2')) { e('err-reg-pw2',true); ok=false; } else e('err-reg-pw2',false);
  if (!ok) return;
  show('reg-success');
  document.querySelector('#portal-register .fsub').disabled = true;
}

function switchSvcTab(tab) {
  const isCur = tab === 'current';
  document.getElementById('svc-panel-current').style.display = isCur ? 'block' : 'none';
  document.getElementById('svc-panel-past').style.display = isCur ? 'none' : 'block';
  document.getElementById('svc-tab-cur').style.background = isCur ? 'var(--teal2)' : 'white';
  document.getElementById('svc-tab-cur').style.color = isCur ? 'white' : 'var(--mid)';
  document.getElementById('svc-tab-past').style.background = isCur ? 'white' : 'var(--teal2)';
  document.getElementById('svc-tab-past').style.color = isCur ? 'var(--mid)' : 'white';
}

/* ── PAYMENT ── */
function selectPayMethod(method) {
  ['credit','insurance','check'].forEach(m => {
    const el = document.getElementById('pm-' + m);
    if (el) el.style.borderColor = m===method ? 'var(--teal2)' : 'var(--border)';
  });
  document.getElementById('pay-card-fields').style.display = method==='credit' ? 'block' : 'none';
  document.getElementById('pay-insurance-fields').style.display = method==='insurance' ? 'block' : 'none';
  document.getElementById('pay-check-fields').style.display = method==='check' ? 'block' : 'none';
  document.getElementById('err-pay-method').style.display = 'none';
}

function submitPayment() {
  const method = document.querySelector('input[name="pay-method"]:checked');
  if (!method) { document.getElementById('err-pay-method').style.display='block'; return; }
  const e = (id, show) => { const el=document.getElementById(id); if(el) el.style.display=show?'block':'none'; };
  if (method.value === 'credit') {
    let ok = true;
    const name = document.getElementById('pay-name').value.trim();
    const card = document.getElementById('pay-card').value.replace(/\s/g,'');
    const exp = document.getElementById('pay-exp').value.trim();
    const cvv = document.getElementById('pay-cvv').value.trim();
    const zip = document.getElementById('pay-zip').value.trim();
    if (!name) { e('err-pay-name',true); ok=false; } else e('err-pay-name',false);
    if (card.length !== 16 || isNaN(card)) { e('err-pay-card',true); ok=false; } else e('err-pay-card',false);
    if (!/^\d{2}\/\d{2}$/.test(exp)) { e('err-pay-exp',true); ok=false; } else e('err-pay-exp',false);
    if (!cvv || cvv.length < 3) { e('err-pay-cvv',true); ok=false; } else e('err-pay-cvv',false);
    if (!zip || zip.length !== 5) { e('err-pay-zip',true); ok=false; } else e('err-pay-zip',false);
    if (!ok) return;
  }
  document.getElementById('pay-form').style.display='none';
  show('pay-success');
}
function resetPayment() {
  hide('pay-success');
  document.getElementById('pay-form').style.display='block';
  document.querySelectorAll('input[name="pay-method"]').forEach(r => r.checked=false);
  ['pay-card-fields','pay-insurance-fields','pay-check-fields'].forEach(id => hide(id));
  ['pm-credit','pm-insurance','pm-check'].forEach(id => { const el=document.getElementById(id); if(el) el.style.borderColor='var(--border)'; });
}

/* ── VIDEO NARRATION (Web Speech API) ── */
let narrationOn = false;
const NARRATION = [
  'Welcome to Manzanita Health Care. We are the Bay Area\'s most trusted home health agency, serving over 1,200 patients with compassion and clinical excellence.',
  'Our mission is to bring expert, dignified care right to your home. We believe every patient deserves to heal and thrive in the comfort and warmth of their own space.',
  'We offer 8 specialized home health programs, including transitional care, companionship, telehealth, meal preparation, medicines delivery, personal hygiene, daily activities, and adult day care.',
  'Our team of over 150 licensed professionals includes registered nurses, certified nursing assistants, physical therapists, and care coordinators, all background-checked and state-certified.',
  'Ready to get started? Call us at 415-823-4400 or book a free in-home assessment online today. We offer same-week start and accept Medicare and Medi-Cal.'
];
let lastNarratedScene = -1;
function toggleNarration() {
  narrationOn = !narrationOn;
  const btn = document.getElementById('narrate-btn');
  if (btn) btn.textContent = narrationOn ? '\uD83D\uDD0A Narration: ON' : '\uD83D\uDD08 Narration: OFF';
  if (!narrationOn) window.speechSynthesis && window.speechSynthesis.cancel();
}
function narrateScene(sceneIdx) {
  if (!narrationOn || sceneIdx === lastNarratedScene) return;
  if (!window.speechSynthesis) return;
  lastNarratedScene = sceneIdx;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(NARRATION[sceneIdx] || '');
  utt.rate = 0.92; utt.pitch = 1.0; utt.volume = 1.0;
  window.speechSynthesis.speak(utt);
}

/* ── NAV SEARCH BOX ── */
document.addEventListener('DOMContentLoaded', () => {
  updateVidUI();
  const navInput = document.getElementById('nav-search-input');
  if(navInput) {
    navInput.addEventListener('keydown', e => {
      if(e.key==='Enter') doSearch(navInput.value);
    });
  }
});

function scrollVid() { go('video'); }

/* ══════════════════════════════
   SPRINT 3 — LIVE CHAT (US-33, US-34)
══════════════════════════════ */
const CHAT_BOT_RESPONSES = {
  default: [
    "Thank you for reaching out! A registered nurse will be with you shortly. In the meantime, can I get your patient ID?",
    "I understand. Our care team is looking into that for you right now.",
    "Great question! Let me check with our nursing staff and get back to you in just a moment.",
    "I'm sorry to hear that. We'll prioritize your concern and have someone call you within 10 minutes if needed.",
    "Absolutely — we handle that service regularly. Let me connect you with the right caregiver.",
  ],
  keywords: {
    pain: "I'm sorry you're experiencing pain. Please describe the severity (1–10) and I'll connect you with an RN immediately.",
    medicine: "For medication questions, I'm connecting you to our pharmacist coordinator. Please hold for 2 minutes.",
    appointment: "I can help reschedule! What date and time works best? Our earliest opening is tomorrow at 8 AM.",
    billing: "For billing questions, please call (415) 823-4401 or I can transfer this chat to our billing team.",
    emergency: "🚨 If this is a medical emergency, please call 911. For urgent care concerns, call (415) 823-4400 now.",
    schedule: "To schedule a visit, I'll transfer you to our scheduling team. Expected wait: under 2 minutes.",
  }
};

let chatAgentName = 'Rosa Hernandez, CNA';
let chatAgentImg = 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=80&q=75';
let chatBotIdx = 0;
let chatOpen = false;

function openChat() {
  go('support');
  setTimeout(() => document.getElementById('chat-input') && document.getElementById('chat-input').focus(), 300);
}

function selectAgent(name, img) {
  chatAgentName = name; chatAgentImg = img;
  const nameEl = document.getElementById('chat-agent-name');
  const imgEl = document.getElementById('chat-agent-img');
  if (nameEl) nameEl.textContent = name;
  if (imgEl) imgEl.src = img;
  document.querySelectorAll('.chat-agent-card').forEach(c => {
    c.style.borderColor = 'var(--border)';
    c.style.background = 'white';
  });
  event.currentTarget.style.borderColor = 'var(--teal2)';
  event.currentTarget.style.background = 'var(--teal-l)';
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');
  if (!input || !messages) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  // User message
  const now = new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  const userMsg = document.createElement('div');
  userMsg.style.cssText = 'display:flex;justify-content:flex-end;';
  userMsg.innerHTML = `<div style="background:var(--teal2);border-radius:12px 12px 0 12px;padding:10px 14px;max-width:78%;"><div style="font-size:0.82rem;color:white;line-height:1.6;">${text}</div><div style="font-size:0.67rem;color:rgba(255,255,255,0.65);margin-top:4px;text-align:right;">Today, ${now} ✓✓</div></div>`;
  messages.appendChild(userMsg);
  messages.scrollTop = messages.scrollHeight;

  // Typing indicator
  const typing = document.getElementById('chat-typing');
  if (typing) typing.style.display = 'block';

  // Bot response
  setTimeout(() => {
    if (typing) typing.style.display = 'none';
    const lower = text.toLowerCase();
    let response = CHAT_BOT_RESPONSES.default[chatBotIdx % CHAT_BOT_RESPONSES.default.length];
    chatBotIdx++;
    for (const [key, val] of Object.entries(CHAT_BOT_RESPONSES.keywords)) {
      if (lower.includes(key)) { response = val; break; }
    }
    const botMsg = document.createElement('div');
    botMsg.style.cssText = 'display:flex;gap:10px;align-items:flex-end;';
    botMsg.innerHTML = `<img src="${chatAgentImg}" style="width:30px;height:30px;border-radius:50%;object-fit:cover;flex-shrink:0;"/><div style="background:white;border-radius:12px 12px 12px 0;padding:10px 14px;max-width:78%;box-shadow:0 1px 4px rgba(0,0,0,0.08);"><div style="font-size:0.82rem;color:var(--text);line-height:1.6;">${response}</div><div style="font-size:0.67rem;color:var(--muted);margin-top:4px;">Today, ${now}</div></div>`;
    messages.appendChild(botMsg);
    messages.scrollTop = messages.scrollHeight;
  }, 1200 + Math.random()*800);
}

function requestCallback() {
  const num = document.getElementById('callback-num');
  if (!num || !num.value.trim()) { num && (num.style.borderColor='#EF5350'); return; }
  num.style.borderColor = 'var(--border)';
  show('callback-confirm');
  setTimeout(() => hide('callback-confirm'), 8000);
}

/* ══════════════════════════════
   SPRINT 3 — TELEHEALTH MESSAGING (US-38)
══════════════════════════════ */
const TELE_RESPONSES = [
  "Understood! I've noted that and will update your care plan accordingly.",
  "Thank you for letting me know. I'll discuss this at our team meeting this afternoon.",
  "I've scheduled that for your next visit. You'll receive a confirmation SMS shortly.",
  "That sounds like progress! Keep monitoring and message me if anything changes.",
  "I'll have David Kim review the physical therapy notes before your next session.",
];
let teleIdx = 0;

function sendTeleMessage() {
  const input = document.getElementById('tele-input');
  const messages = document.getElementById('tele-messages');
  if (!input || !messages) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  const now = new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  const userMsg = document.createElement('div');
  userMsg.style.cssText = 'display:flex;justify-content:flex-end;';
  userMsg.innerHTML = `<div style="background:var(--teal2);border-radius:12px 12px 0 12px;padding:10px 14px;max-width:80%;"><div style="font-size:0.82rem;color:white;line-height:1.6;">${text}</div><div style="font-size:0.67rem;color:rgba(255,255,255,0.65);margin-top:4px;text-align:right;">Today, ${now} ✓✓</div></div>`;
  messages.appendChild(userMsg);
  messages.scrollTop = messages.scrollHeight;
  const typing = document.getElementById('tele-typing');
  if (typing) typing.style.display = 'block';
  setTimeout(() => {
    if (typing) typing.style.display = 'none';
    const resp = TELE_RESPONSES[teleIdx % TELE_RESPONSES.length]; teleIdx++;
    const botMsg = document.createElement('div');
    botMsg.style.cssText = 'display:flex;gap:8px;align-items:flex-end;';
    botMsg.innerHTML = `<img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=60&q=75" style="width:28px;height:28px;border-radius:50%;object-fit:cover;flex-shrink:0;"/><div style="background:white;border-radius:12px 12px 12px 0;padding:10px 14px;max-width:80%;box-shadow:0 1px 4px rgba(0,0,0,0.07);"><div style="font-size:0.82rem;color:var(--text);line-height:1.6;">${resp}</div><div style="font-size:0.67rem;color:var(--muted);margin-top:4px;">Today, ${now}</div></div>`;
    messages.appendChild(botMsg);
    messages.scrollTop = messages.scrollHeight;
  }, 1400);
}

/* ══════════════════════════════
   SPRINT 3 — VIDEO CALL (US-39)
══════════════════════════════ */
let callSeconds = 0, callTimerInterval = null;
let micOn = true, camOn = true;

function startVideoCall() {
  hide('video-call-idle');
  show('video-call-active');
  callSeconds = 0;
  callTimerInterval = setInterval(() => {
    callSeconds++;
    const m = String(Math.floor(callSeconds/60)).padStart(2,'0');
    const s = String(callSeconds%60).padStart(2,'0');
    const el = document.getElementById('call-timer');
    if (el) el.textContent = m + ':' + s;
  }, 1000);
}

function endVideoCall() {
  clearInterval(callTimerInterval);
  hide('video-call-active');
  show('video-call-idle');
  // Show end message
  const el = document.getElementById('video-call-idle');
  if (el) {
    const notice = document.createElement('div');
    notice.style.cssText = 'background:#E8F5E9;border:1.5px solid #A5D6A7;border-radius:10px;padding:12px;font-size:0.82rem;color:var(--green);font-weight:600;text-align:center;margin-top:12px;';
    notice.innerHTML = '&#9989; Call ended. Duration: ' + String(Math.floor(callSeconds/60)).padStart(2,'0') + ':' + String(callSeconds%60).padStart(2,'0') + '. A summary will be sent to your portal.';
    el.appendChild(notice);
    setTimeout(() => notice.remove(), 6000);
  }
}

function toggleMic() {
  micOn = !micOn;
  const btn = document.getElementById('mic-btn');
  if (btn) { btn.textContent = micOn ? '🎤' : '🔇'; btn.style.background = micOn ? 'rgba(255,255,255,0.15)' : 'rgba(244,67,54,0.5)'; }
}
function toggleCam() {
  camOn = !camOn;
  const btn = document.getElementById('cam-btn');
  if (btn) { btn.textContent = camOn ? '📷' : '📷'; btn.style.background = camOn ? 'rgba(255,255,255,0.15)' : 'rgba(244,67,54,0.5)'; }
}
function shareScreen() { alert('Screen sharing is available in the desktop app. Download Manzanita Desktop at manzanitahealth.com/app'); }

/* ══════════════════════════════
   PAGES ARRAY UPDATE (Sprint 3)
══════════════════════════════ */
PAGES.push('support', 'telehealth-portal', 'partners');

/* ══════════════════════════════
   SPRINT 4 JS
══════════════════════════════ */

/* Social media links (US-53) */
const SOCIAL_URLS = {
  facebook:  'https://www.facebook.com/manzanitahealthcare',
  instagram: 'https://www.instagram.com/manzanitahealthcare',
  linkedin:  'https://www.linkedin.com/company/manzanita-health-care',
  twitter:   'https://www.twitter.com/manzanitahealth'
};
function openSocial(platform) {
  const url = SOCIAL_URLS[platform];
  if (url) window.open(url, '_blank');
}

/* News newsletter subscribe */
function subscribeNews() {
  const el = document.getElementById('news-email');
  if (!el || !el.value.trim() || !el.value.includes('@')) {
    if (el) el.style.borderColor = '#EF5350';
    return;
  }
  el.style.borderColor = '';
  show('news-sub-ok');
  el.value = '';
  setTimeout(() => hide('news-sub-ok'), 5000);
}

/* Careers apply */
function applyJob(title) {
  const el = document.getElementById('job-applied');
  const titleEl = document.getElementById('job-applied-title');
  if (titleEl) titleEl.textContent = 'Applied for: ' + title + '. Our HR team will contact you within 3 business days.';
  if (el) { el.style.display = 'block'; el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  setTimeout(() => { if (el) el.style.display = 'none'; }, 7000);
}

/* Feedback star rating */
let currentRating = 0;
function setRating(n) {
  currentRating = n;
  document.querySelectorAll('.star-btn').forEach((btn, i) => {
    btn.style.color = i < n ? '#F9A825' : '#DDD';
  });
}

function submitFeedback() {
  const type = document.getElementById('fb-type').value;
  const msg  = document.getElementById('fb-msg').value.trim();
  let ok = true;
  document.getElementById('err-fb-type').style.display   = !type ? 'block' : 'none';
  document.getElementById('err-fb-rating').style.display = !currentRating ? 'block' : 'none';
  document.getElementById('err-fb-msg').style.display    = !msg ? 'block' : 'none';
  if (!type || !currentRating || !msg) return;

  // Add to display
  const name  = document.getElementById('fb-name').value.trim() || 'Anonymous';
  const svc   = document.getElementById('fb-svc').value || '';
  const stars = '★'.repeat(currentRating) + '☆'.repeat(5 - currentRating);
  const now   = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const card  = document.createElement('div');
  card.style.cssText = 'background:white;border:1.5px solid var(--border);border-radius:12px;padding:18px;box-shadow:0 2px 8px rgba(0,0,0,0.05);animation:fadeIn 0.4s;';
  card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div style="font-size:0.82rem;font-weight:700;color:var(--navy);">${name}</div><div style="color:var(--gold);font-size:0.9rem;">${stars}</div></div><div style="font-size:0.76rem;color:var(--teal2);font-weight:600;margin-bottom:6px;">${type}${svc ? ' &middot; ' + svc : ''}</div><p style="font-size:0.82rem;color:var(--mid);line-height:1.7;">"${msg}"</p><div style="font-size:0.7rem;color:var(--muted);margin-top:6px;">${now}</div>`;
  const display = document.getElementById('feedback-display');
  if (display) display.prepend(card);

  show('fb-ok');
  document.getElementById('fb-name').value = '';
  document.getElementById('fb-msg').value  = '';
  document.getElementById('fb-type').value = '';
  setRating(0);
  setTimeout(() => hide('fb-ok'), 5000);
}

/* Forum post */
function postForum() {
  const name = document.getElementById('forum-name').value.trim() || 'Anonymous';
  const msg  = document.getElementById('forum-msg').value.trim();
  const cat  = document.getElementById('forum-cat').value;
  if (!msg) { document.getElementById('forum-msg').style.borderColor = '#EF5350'; return; }
  document.getElementById('forum-msg').style.borderColor = '';
  const initials = name === 'Anonymous' ? 'AN' : name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  const colors = ['var(--teal-l)','#EBF3FF','var(--gold-l)','#F3E5F5'];
  const tc = ['var(--teal2)','var(--blue)','#7B6200','#7B1FA2'];
  const ci = Math.floor(Math.random() * colors.length);
  const now = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const card = document.createElement('div');
  card.style.cssText = 'background:white;border:1.5px solid var(--border);border-radius:14px;padding:20px;box-shadow:var(--shadow);animation:fadeIn 0.4s;';
  card.innerHTML = `<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;"><div style="width:36px;height:36px;background:${colors[ci]};border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:${tc[ci]};">${initials}</div><div><div style="font-size:0.84rem;font-weight:700;color:var(--navy);">${name}</div><div style="font-size:0.7rem;color:var(--muted);">${now} &middot; ${cat}</div></div></div><p style="font-size:0.82rem;color:var(--mid);line-height:1.7;">${msg}</p><div style="display:flex;gap:12px;margin-top:12px;"><button onclick="likePost(this)" style="background:none;border:1.5px solid var(--border);border-radius:8px;padding:5px 12px;font-size:0.76rem;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;color:var(--mid);">&#128077; 0 Likes</button></div>`;
  const posts = document.getElementById('forum-posts');
  if (posts) posts.prepend(card);
  document.getElementById('forum-name').value = '';
  document.getElementById('forum-msg').value  = '';
}

function likePost(btn) {
  const m = btn.textContent.match(/(\d+)/);
  if (m) {
    const n = parseInt(m[1]) + 1;
    btn.textContent = '👍 ' + n + ' Likes';
    btn.style.borderColor = 'var(--teal2)';
    btn.style.color = 'var(--teal2)';
  }
}

function filterForum(topic) {
  const posts = document.getElementById('forum-posts');
  if (posts) posts.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* Update PAGES array */
PAGES.push('location', 'terms', 'news', 'careers', 'feedback', 'forum', 'other-services');

/* Update search index with Sprint 4 pages */
SEARCH_INDEX.push(
  { title:'Our Locations', desc:'Office addresses and interactive map for SF, Oakland, and San Jose', page:'location', tags:'address map office directions bay area' },
  { title:'Terms & Conditions', desc:'Legal terms, patient rights, HIPAA, payment policies', page:'terms', tags:'terms conditions legal privacy hipaa rights' },
  { title:'News & Partnerships', desc:'Latest news, press releases, and partnership announcements', page:'news', tags:'news update press release award partnership' },
  { title:'Careers', desc:'Open job listings for RNs, CNAs, and care coordinators', page:'careers', tags:'jobs hiring careers nurse caregiver rn cna' },
  { title:'Feedback', desc:'Submit a compliment, suggestion, or complaint about our services', page:'feedback', tags:'feedback review rating compliment complaint' },
  { title:'Community Forum', desc:'Patient and family discussion board moderated by care team', page:'forum', tags:'forum community discussion post family patient' },
  { title:'Additional Services', desc:'Memory care, overnight care, multilingual, palliative, concierge', page:'other-services', tags:'memory dementia overnight live-in multilingual palliative concierge' }
);
