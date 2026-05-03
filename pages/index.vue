<template>
  <div class="page-wrapper">

    <!-- Noise texture overlay -->
    <div class="noise-overlay" aria-hidden="true"></div>

    <!-- ─── HEADER ─── -->
    <header class="header">
      <div class="container header-inner">
        <div class="logo">
          <span class="logo-icon">💬</span>
          <span>From Chat to Cash</span>
        </div>
        <a href="#buy" class="btn-primary btn-sm">Get Access →</a>
      </div>
    </header>

    <!-- ─── HERO ─── -->
    <section class="hero">
      <div class="container hero-inner">

        <div class="badge-pill">
          <span class="badge-dot"></span>
          ₦5,000 · Instant Access · Digital Download
        </div>

        <h1 class="hero-title">
          Turn WhatsApp<br />
          <span class="gradient-text">Leads Into</span><br />
          Paying Customers
        </h1>

        <p class="hero-sub">
          Stop hearing <em>"How much?"</em> then silence forever.<br class="hide-mobile" />
          Get the scripts, follow-up system, and closing psychology<br class="hide-mobile" />
          that fills your account with daily alerts.
        </p>

        <div class="hero-cta-row">
          <a href="#buy" class="btn-primary btn-lg pulse-ring">
            Get Instant Access – ₦5,000
          </a>
          <p class="hero-cta-sub">🔒 Secure payment via Paystack · PDF delivered instantly</p>
        </div>

        <!-- Social proof numbers -->
        <!-- <div class="stats-row">
          <div class="stat">
            <span class="stat-num">2,400+</span>
            <span class="stat-label">Copies Sold</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">4.9★</span>
            <span class="stat-label">Average Rating</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">₦10M+</span>
            <span class="stat-label">Revenue Generated</span>
          </div>
        </div> -->
      </div>

      <!-- Floating WhatsApp mockup -->
      <div class="hero-visual" aria-hidden="true">
        <div class="phone-mockup">
          <div class="chat-bubble received">How much is it? 👀</div>
          <div class="chat-bubble sent">Here's exactly what you get… 💼</div>
          <div class="chat-bubble received">Send me your account details!</div>
          <div class="chat-bubble sent alert-bubble">🟢 Alert: ₦45,000 CR</div>
        </div>
      </div>
    </section>

    <!-- ─── COUNTDOWN ─── -->
    <section class="countdown-section">
      <div class="container countdown-inner">
        <p class="countdown-label">⚡ Price goes up when the timer hits zero</p>
        <div class="countdown-timer">
          <div class="time-block">
            <span class="time-num" id="cd-hours">{{ countdown.hours }}</span>
            <span class="time-unit">HRS</span>
          </div>
          <span class="time-sep">:</span>
          <div class="time-block">
            <span class="time-num" id="cd-mins">{{ countdown.mins }}</span>
            <span class="time-unit">MIN</span>
          </div>
          <span class="time-sep">:</span>
          <div class="time-block">
            <span class="time-num" id="cd-secs">{{ countdown.secs }}</span>
            <span class="time-unit">SEC</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── PAIN POINTS ─── -->
    <section class="pain-section">
      <div class="container">
        <div class="section-label">DOES THIS SOUND FAMILIAR?</div>
        <h2 class="section-title">You're Losing Money<br />Every. Single. Day.</h2>

        <div class="pain-grid">
          <div class="pain-card" v-for="pain in pains" :key="pain.emoji">
            <div class="pain-emoji">{{ pain.emoji }}</div>
            <p>{{ pain.text }}</p>
          </div>
        </div>

        <div class="pain-cta">
          <p class="pain-cta-text">If any of this hit different — this ebook was written for you.</p>
          <a href="#buy" class="btn-primary">Fix This Now →</a>
        </div>
      </div>
    </section>

    <!-- ─── WHAT'S INSIDE ─── -->
    <section class="inside-section">
      <div class="container">
        <div class="section-label">WHAT YOU GET</div>
        <h2 class="section-title">Everything Inside<br />The Ebook</h2>

        <div class="inside-grid">
          <div class="inside-card" v-for="item in insideItems" :key="item.title">
            <div class="inside-icon">{{ item.icon }}</div>
            <div>
              <h3 class="inside-title">{{ item.title }}</h3>
              <p class="inside-desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Bonuses -->
        <div class="bonus-box">
          <div class="bonus-badge">🎁 FREE BONUSES</div>
          <h3 class="bonus-title">Worth ₦15,000 — Yours Free Today</h3>
          <div class="bonus-list">
            <div class="bonus-item" v-for="bonus in bonuses" :key="bonus.name">
              <div class="bonus-check">✓</div>
              <div>
                <strong>{{ bonus.name }}</strong>
                <p>{{ bonus.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── TESTIMONIALS ─── -->
    <section class="testimonials-section">
      <div class="container">
        <div class="section-label">REAL RESULTS</div>
        <h2 class="section-title">People Are Getting<br />Paid Daily</h2>

        <div class="testi-grid">
          <div class="testi-card" v-for="t in testimonials" :key="t.name">
            <div class="testi-stars">★★★★★</div>
            <p class="testi-quote">"{{ t.quote }}"</p>
            <div class="testi-author">
              <div class="testi-avatar">{{ t.initials }}</div>
              <div>
                <strong>{{ t.name }}</strong>
                <span>{{ t.role }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── TRUST BADGES ─── -->
    <section class="trust-section">
      <div class="container trust-inner">
        <div class="trust-badge" v-for="badge in trustBadges" :key="badge.label">
          <span class="trust-icon">{{ badge.icon }}</span>
          <span>{{ badge.label }}</span>
        </div>
      </div>
    </section>

    <!-- ─── BUY SECTION ─── -->
    <section id="buy" class="buy-section">
  <div class="container buy-inner">

    <div class="buy-card">

      <div class="buy-header">
        <div class="buy-badge">INSTANT ACCESS</div>
        <h2 class="buy-title">From Chat to Cash</h2>
        <p class="buy-sub">Complete WhatsApp Closing System + Bonuses</p>

        <div class="buy-price-row">
          <span class="buy-old-price">₦8,500</span>
          <span class="buy-price">₦5,000</span>
        </div>

        <p class="buy-savings">Today only — Save ₦3,500</p>
      </div>

      <!-- FORM -->
      <div class="buy-form">

        <input
          v-model="fullName"
          type="text"
          placeholder="Full Name"
          class="buy-input"
        />

        <input
          v-model="email"
          type="email"
          placeholder="Email Address"
          class="buy-input"
        />

        <input
          v-model="phone"
          type="tel"
          placeholder="WhatsApp Number (Optional)"
          class="buy-input"
        />

        <button
          @click="payWithPaystack"
          :disabled="loading"
          class="btn-buy"
        >
          <span v-if="!loading">Pay Securely – ₦5,000</span>
          <span v-else>Processing...</span>
        </button>

        <p class="buy-guarantee">
          🔒 Secure Checkout · Instant Delivery · Paystack Protected
        </p>

      </div>

    </div>

  </div>
</section>

    <!-- ─── FOOTER ─── -->
    <footer class="footer">
      <div class="container footer-inner">
        <div class="logo">
          <span>💬</span>
          <span>From Chat to Cash</span>
        </div>
        <p class="footer-copy">© 2026 From Chat to Cash. All rights reserved.</p>
        <p class="footer-disclaimer">This product is a digital ebook. Results vary based on individual effort.</p>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

const fullName = ref('')
const email = ref('')
const phone = ref('')
//get public key from env variable
const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
const amount = 500000 // ₦5,000 in kobo
const loading = ref(false)



const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}


// ── Countdown ──────────────────────────────────────────────
const countdown = reactive({ hours: '05', mins: '59', secs: '59' })
let cdInterval = null

const startCountdown = () => {
  const end = Date.now() + 6 * 60 * 60 * 1000
  cdInterval = setInterval(() => {
    const diff = Math.max(0, end - Date.now())
    const h = Math.floor(diff / 3600000)
    const m = Math.floor((diff % 3600000) / 60000)
    const s = Math.floor((diff % 60000) / 1000)
    countdown.hours = String(h).padStart(2, '0')
    countdown.mins = String(m).padStart(2, '0')
    countdown.secs = String(s).padStart(2, '0')
  }, 1000)
}

onMounted(() => startCountdown())
onUnmounted(() => clearInterval(cdInterval))

// ── Data ───────────────────────────────────────────────────
const pains = [
  { emoji: '😮‍💨', text: 'You get "how much?" messages daily but no one ever pays' },
  { emoji: '📵', text: 'You reply instantly but they ghost after seeing the price' },
  { emoji: '😤', text: 'You spend money on ads but WhatsApp leads go cold' },
  { emoji: '🤷‍♂️', text: 'You don\'t know what to say after "I\'ll think about it"' },
  { emoji: '😰', text: 'You lower your prices just to make a sale — and still lose' },
  { emoji: '🔁', text: 'Every month you restart with zero — no consistent income' },
]

const insideItems = [
  { icon: '💬', title: 'First Reply Formula', desc: 'The exact words to say in your first message that hooks leads immediately.' },
  { icon: '💰', title: '"How Much?" Handler', desc: 'Stop losing people at price. Use our 3-step answer that sells value first.' },
  { icon: '🔁', title: 'Follow-Up Money System', desc: 'A 7-day follow-up sequence that brings back cold leads automatically.' },
  { icon: '🤝', title: 'Natural Closing Scripts', desc: 'Close without pressure. Scripts that feel like helpful conversations.' },
  { icon: '🛡️', title: 'Objection Handling Templates', desc: 'Ready answers for "too expensive", "I\'ll think about it", and more.' },
  { icon: '📅', title: 'Daily WhatsApp Workflow', desc: 'Your complete daily sales routine to hit consistent income targets.' },
]

const bonuses = [
  { name: '50 Closing Scripts', desc: 'Copy-paste scripts for every sales situation on WhatsApp.' },
  { name: 'Follow-Up Vault', desc: '30 done-for-you follow-up messages — set and forget.' },
  { name: 'Ads to WhatsApp Starter Guide', desc: 'Run ads that send warm, ready-to-buy leads straight to your DMs.' },
]

const testimonials = [
  { quote: 'Made ₦180,000 in my first week after applying the follow-up system. This changed everything for my business.', name: 'Adaeze O.', role: 'Fashion Designer, Lagos', initials: 'AO' },
  { quote: 'I used to panic when people asked "how much". Now I welcome it. Closed 3 clients in one day using the scripts.', name: 'Emeka S.', role: 'Realtor, Abuja', initials: 'ES' },
  { quote: 'Every vendor in my market needs this. I went from ₦50k months to ₦300k in 6 weeks. Not a joke.', name: 'Blessing K.', role: 'Cosmetics Seller, PH', initials: 'BK' },
]

const trustBadges = [
  { icon: '🔒', label: 'SSL Secured Payment' },
  { icon: '⚡', label: 'Instant Delivery' },
  { icon: '✅', label: 'Paystack Verified' },
  { icon: '🔄', label: '7-Day Guarantee' },
  { icon: '📱', label: '2,400+ Students' },
]

const buyFeatures = [
  'Complete "From Chat to Cash" Ebook (PDF)',
  '50 Closing Scripts (Bonus)',
  'Follow-Up Vault – 30 Messages (Bonus)',
  'Ads to WhatsApp Starter Guide (Bonus)',
  'Lifetime Access – Yours to Keep',
  '7-Day Money-Back Guarantee',
]

const recentBuyers = [
  { initials: 'TO', name: 'Tunde O.', city: 'Lagos' },
  { initials: 'CF', name: 'Chioma F.', city: 'Enugu' },
  { initials: 'BM', name: 'Bashir M.', city: 'Kano' },
]

// ── Paystack ───────────────────────────────────────────────
useHead({
  script: [
    { src: 'https://js.paystack.co/v1/inline.js', async: true },
    {
      innerHTML: `
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
        (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init','REPLACE_PIXEL_ID');fbq('track','PageView');
      `
    }
  ]
})

const payWithPaystack = () => {
  if (!fullName.value.trim()) {
    alert('Enter your full name')
    return
  }

  if (!isValidEmail(email.value)) {
    alert('Enter valid email')
    return
  }

  loading.value = true

  if (window.fbq) {
    window.fbq('track', 'InitiateCheckout', {
      value: 5000,
      currency: 'NGN'
    })
  }

  const handler = window.PaystackPop.setup({
    key: publicKey,
    email: email.value,
    amount,
    currency: 'NGN',
    ref: 'fctc_' + Date.now(),

    callback: function(response) {
      loading.value = true

      $fetch('/api/verify-payment', {
        method: 'POST',
        body: {
          reference: response.reference,
          fullName: fullName.value
        }
      }).then(res => {
        loading.value = false

        if (res.success) {
          window.location.href = '/thank-you?ref=' + response.reference
        } else {
          alert('Delivery failed. Reason: ' + (res.message || 'Unknown') + '. Contact support.')
        }
      }).catch(err => {
        loading.value = false
        alert('Payment successful, but server error occurred.')
      })
    },

    onClose() {
      loading.value = false
    }
  })

  handler.openIframe()
}
</script>

<style>
/* ── Reset & Base ─────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #080c10;
  --surface: #0e1420;
  --surface2: #151c2a;
  --border: rgba(255,255,255,0.08);
  --green: #00e96e;
  --green-dim: #00c45b;
  --green-glow: rgba(0,233,110,0.18);
  --text: #f0f4ff;
  --text-muted: #7a8499;
  --text-dim: #3d4a60;
  --font-display: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  overflow-x: hidden;
}

/* ── Noise Texture ────────────────────────────── */
.noise-overlay {
  position: fixed; inset: 0; pointer-events: none; z-index: 999;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  opacity: 0.4;
}

/* ── Container ────────────────────────────────── */
.container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.page-wrapper { min-height: 100vh; position: relative; }

/* ── Gradient text ────────────────────────────── */
.gradient-text {
  background: linear-gradient(135deg, var(--green) 0%, #00b8ff 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

/* ── Buttons ──────────────────────────────────── */
.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--green); color: #080c10;
  font-family: var(--font-display); font-weight: 700;
  border-radius: 14px; text-decoration: none; transition: all 0.2s;
  border: none; cursor: pointer;
}
.btn-primary:hover { background: var(--green-dim); transform: translateY(-2px); box-shadow: 0 12px 40px var(--green-glow); }
.btn-sm { padding: 10px 20px; font-size: 14px; }
.btn-lg { padding: 18px 36px; font-size: 18px; border-radius: 18px; }

.pulse-ring {
  position: relative;
  box-shadow: 0 0 0 0 var(--green-glow);
  animation: pulse 2.5s infinite;
}
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(0,233,110,0.4); }
  70% { box-shadow: 0 0 0 20px rgba(0,233,110,0); }
  100% { box-shadow: 0 0 0 0 rgba(0,233,110,0); }
}

/* ── Section labels ───────────────────────────── */
.section-label {
  font-size: 11px; font-weight: 700; letter-spacing: 0.15em;
  color: var(--green); text-transform: uppercase; margin-bottom: 16px;
}
.section-title {
  font-family: var(--font-display); font-size: clamp(32px, 5vw, 52px);
  font-weight: 800; line-height: 1.1; margin-bottom: 48px;
}

/* ── HEADER ───────────────────────────────────── */
.header {
  position: sticky; top: 0; z-index: 100;
  background: rgba(8,12,16,0.85); backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}
.header-inner { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; }
.logo { display: flex; align-items: center; gap: 10px; font-family: var(--font-display); font-weight: 700; font-size: 18px; }
.logo-icon { font-size: 22px; }

/* ── HERO ─────────────────────────────────────── */
.hero {
  padding: 80px 0 60px;
  background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,233,110,0.12) 0%, transparent 70%);
  position: relative; overflow: hidden;
}
.hero-inner { text-align: center; position: relative; z-index: 2; }

.badge-pill {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 100px; padding: 8px 18px; font-size: 13px;
  color: var(--text-muted); margin-bottom: 32px;
}
.badge-dot { width: 8px; height: 8px; background: var(--green); border-radius: 50%; animation: blink 1.5s infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(42px, 8vw, 82px);
  font-weight: 800; line-height: 1.05;
  margin-bottom: 24px;
}
.hero-sub {
  font-size: clamp(16px, 2.5vw, 20px); color: var(--text-muted);
  max-width: 620px; margin: 0 auto 40px; line-height: 1.7;
}
.hero-sub em { color: var(--text); font-style: italic; }
.hero-cta-row { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.hero-cta-sub { font-size: 13px; color: var(--text-muted); }

.stats-row {
  display: flex; align-items: center; justify-content: center; gap: 0;
  margin-top: 60px; background: var(--surface); border: 1px solid var(--border);
  border-radius: 20px; padding: 24px 40px; max-width: 520px; margin-left: auto; margin-right: auto;
}
.stat { display: flex; flex-direction: column; align-items: center; flex: 1; }
.stat-num { font-family: var(--font-display); font-size: 28px; font-weight: 800; color: var(--green); }
.stat-label { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
.stat-divider { width: 1px; height: 40px; background: var(--border); margin: 0 24px; }

/* Phone mockup */
.hero-visual {
  margin-top: 60px; display: flex; justify-content: center;
}
.phone-mockup {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 24px; padding: 24px; max-width: 320px; width: 100%;
  display: flex; flex-direction: column; gap: 12px;
  box-shadow: 0 40px 100px rgba(0,0,0,0.5);
}
.chat-bubble {
  padding: 12px 16px; border-radius: 18px; font-size: 14px;
  max-width: 80%; line-height: 1.5;
}
.chat-bubble.received {
  background: var(--surface2); color: var(--text);
  border-bottom-left-radius: 4px; align-self: flex-start;
}
.chat-bubble.sent {
  background: #075e54; color: #fff;
  border-bottom-right-radius: 4px; align-self: flex-end;
}
.chat-bubble.alert-bubble {
  background: linear-gradient(135deg, #00401e, #006632);
  border: 1px solid var(--green); font-weight: 700; color: var(--green);
  animation: alertPop 1s ease infinite alternate;
}
@keyframes alertPop { from{transform:scale(1)} to{transform:scale(1.02)} }

/* ── COUNTDOWN ─────────────────────────────────── */
.countdown-section {
  background: linear-gradient(135deg, #0a1a0e, #081412);
  border-top: 1px solid rgba(0,233,110,0.2); border-bottom: 1px solid rgba(0,233,110,0.2);
  padding: 28px 0;
}
.countdown-inner { display: flex; align-items: center; justify-content: center; gap: 32px; flex-wrap: wrap; }
.countdown-label { color: var(--green); font-weight: 600; font-size: 15px; }
.countdown-timer { display: flex; align-items: center; gap: 8px; }
.time-block { display: flex; flex-direction: column; align-items: center; }
.time-num { font-family: var(--font-display); font-size: 36px; font-weight: 800; color: var(--text); line-height: 1; }
.time-unit { font-size: 10px; letter-spacing: 0.1em; color: var(--text-muted); margin-top: 2px; }
.time-sep { font-family: var(--font-display); font-size: 30px; font-weight: 800; color: var(--green); padding-bottom: 8px; }

/* ── PAIN ──────────────────────────────────────── */
.pain-section { padding: 100px 0; }
.pain-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;
}
.pain-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 20px; padding: 28px; display: flex; align-items: flex-start; gap: 16px;
  transition: border-color 0.2s;
}
.pain-card:hover { border-color: rgba(255,60,60,0.3); }
.pain-emoji { font-size: 28px; flex-shrink: 0; }
.pain-card p { color: var(--text-muted); line-height: 1.6; font-size: 15px; }
.pain-cta { text-align: center; margin-top: 56px; }
.pain-cta-text { font-size: 18px; color: var(--text-muted); margin-bottom: 24px; }

/* ── INSIDE ─────────────────────────────────────── */
.inside-section { padding: 100px 0; background: var(--surface); }
.inside-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 48px;
}
.inside-card {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: 20px; padding: 28px; display: flex; gap: 20px; align-items: flex-start;
  transition: all 0.2s;
}
.inside-card:hover { border-color: rgba(0,233,110,0.3); transform: translateY(-3px); }
.inside-icon { font-size: 28px; flex-shrink: 0; }
.inside-title { font-family: var(--font-display); font-weight: 700; font-size: 17px; margin-bottom: 6px; }
.inside-desc { color: var(--text-muted); font-size: 14px; line-height: 1.6; }

.bonus-box {
  background: linear-gradient(135deg, #0a1a0e, #081814);
  border: 1px solid rgba(0,233,110,0.3); border-radius: 24px; padding: 40px;
}
.bonus-badge {
  display: inline-block; background: var(--green); color: #080c10;
  font-size: 11px; font-weight: 800; letter-spacing: 0.12em;
  padding: 6px 14px; border-radius: 100px; margin-bottom: 16px;
}
.bonus-title { font-family: var(--font-display); font-size: 24px; font-weight: 800; margin-bottom: 28px; }
.bonus-list { display: flex; flex-direction: column; gap: 20px; }
.bonus-item { display: flex; gap: 16px; align-items: flex-start; }
.bonus-check {
  width: 24px; height: 24px; background: var(--green); color: #080c10;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 900; flex-shrink: 0; margin-top: 2px;
}
.bonus-item strong { display: block; font-size: 16px; margin-bottom: 4px; }
.bonus-item p { color: var(--text-muted); font-size: 14px; }

/* ── TESTIMONIALS ──────────────────────────────── */
.testimonials-section { padding: 100px 0; }
.testi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
.testi-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 24px; padding: 32px;
  transition: all 0.2s;
}
.testi-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
.testi-stars { color: #f5c518; font-size: 18px; margin-bottom: 16px; letter-spacing: 2px; }
.testi-quote { color: var(--text-muted); font-size: 15px; line-height: 1.7; margin-bottom: 24px; font-style: italic; }
.testi-author { display: flex; align-items: center; gap: 14px; }
.testi-avatar {
  width: 44px; height: 44px; background: linear-gradient(135deg, var(--green), #00b8ff);
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 14px; color: #080c10; flex-shrink: 0;
}
.testi-author strong { display: block; font-size: 15px; }
.testi-author span { color: var(--text-muted); font-size: 13px; }

/* ── TRUST ──────────────────────────────────────── */
.trust-section { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 24px 0; }
.trust-inner { display: flex; flex-wrap: wrap; justify-content: center; gap: 32px; }
.trust-badge { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-muted); font-weight: 500; }
.trust-icon { font-size: 18px; }

/* ── BUY ────────────────────────────────────────── */
.buy-section {
  padding: 100px 0;
  background: radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,233,110,0.08) 0%, transparent 70%);
}
.buy-inner {
  display: grid; grid-template-columns: 1fr auto; gap: 40px; align-items: start;
}
.buy-card {
  background: var(--surface); border: 1px solid rgba(0,233,110,0.3);
  border-radius: 28px; overflow: hidden;
  box-shadow: 0 0 80px rgba(0,233,110,0.08);
}
.buy-header {
  background: linear-gradient(135deg, #0a1a0e, #081814);
  padding: 40px; border-bottom: 1px solid var(--border);
}
.buy-badge {
  display: inline-block; background: var(--green); color: #080c10;
  font-size: 11px; font-weight: 800; letter-spacing: 0.12em;
  padding: 5px 12px; border-radius: 100px; margin-bottom: 16px;
}
.buy-title { font-family: var(--font-display); font-size: 32px; font-weight: 800; margin-bottom: 4px; }
.buy-sub { color: var(--text-muted); margin-bottom: 20px; }
.buy-price-row { display: flex; align-items: baseline; gap: 12px; margin-bottom: 6px; }
.buy-old-price { font-size: 22px; color: var(--text-dim); text-decoration: line-through; }
.buy-price { font-family: var(--font-display); font-size: 52px; font-weight: 800; color: var(--green); }
.buy-savings { font-size: 14px; color: var(--green); font-weight: 600; }

.buy-features { padding: 32px 40px; border-bottom: 1px solid var(--border); display: flex; flex-direction: column; gap: 14px; }
.buy-feature { display: flex; align-items: center; gap: 14px; font-size: 15px; }
.buy-check { width: 22px; height: 22px; background: var(--green); color: #080c10; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 900; flex-shrink: 0; }

.buy-form { padding: 32px 40px; display: flex; flex-direction: column; gap: 14px; }
.buy-input {
  width: 100%; background: var(--bg); border: 1px solid var(--border);
  border-radius: 14px; padding: 16px 20px; color: var(--text);
  font-family: var(--font-body); font-size: 16px;
  transition: border-color 0.2s; outline: none;
}
.buy-input::placeholder { color: var(--text-dim); }
.buy-input:focus { border-color: var(--green); }

.btn-buy {
  width: 100%; background: var(--green); color: #080c10;
  font-family: var(--font-display); font-weight: 800; font-size: 18px;
  border: none; border-radius: 16px; padding: 20px;
  cursor: pointer; transition: all 0.2s;
  display: flex; justify-content: center; align-items: center; gap: 10px;
}







.btn-buy:hover { background: var(--green-dim); transform: translateY(-2px); box-shadow: 0 16px 50px var(--green-glow); }
.btn-arrow { font-size: 20px; }
.buy-guarantee { font-size: 12px; color: var(--text-muted); text-align: center; line-height: 1.6; }



.buy-form {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.buy-input {
  width: 100%;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,.08);
  background: #0d131d;
  color: white;
  font-size: 16px;
  outline: none;
}

.buy-input:focus {
  border-color: #00e96e;
}

.btn-buy {
  width: 100%;
  padding: 18px;
  border: none;
  border-radius: 14px;
  background: #00e96e;
  color: #081018;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
}

.btn-buy:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.buy-guarantee {
  text-align: center;
  font-size: 13px;
  color: #98a3b7;
}




/* Urgency panel */
.urgency-panel {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 24px; padding: 28px; width: 280px;
  display: flex; flex-direction: column; gap: 20px;
}
.urgency-item { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: var(--text-muted); }
.urgency-item strong { color: var(--text); }
.urgency-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; }
.urgency-dot.live { background: var(--green); box-shadow: 0 0 8px var(--green); animation: blink 1.5s infinite; }

.recent-buyers { border-top: 1px solid var(--border); padding-top: 20px; display: flex; flex-direction: column; gap: 10px; }
.recent-label { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-dim); margin-bottom: 4px; }
.buyer { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text-muted); }
.buyer-avatar {
  width: 30px; height: 30px; border-radius: 50%;
  background: linear-gradient(135deg, #1a3a2a, #0e2820);
  border: 1px solid rgba(0,233,110,0.3);
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700; color: var(--green); flex-shrink: 0;
}

/* ── FOOTER ─────────────────────────────────────── */
.footer { border-top: 1px solid var(--border); padding: 40px 0; }
.footer-inner { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
.footer-copy { font-size: 14px; color: var(--text-muted); }
.footer-disclaimer { font-size: 12px; color: var(--text-dim); max-width: 480px; }

/* ── RESPONSIVE ─────────────────────────────────── */
.hide-mobile { display: inline; }

@media (max-width: 768px) {
  .hide-mobile { display: none; }

  .stats-row { flex-direction: column; gap: 20px; padding: 24px; }
  .stat-divider { width: 100%; height: 1px; margin: 0; }

  .countdown-inner { flex-direction: column; gap: 12px; text-align: center; }

  .buy-inner { grid-template-columns: 1fr; }
  .urgency-panel { width: 100%; }

  .buy-header, .buy-features, .buy-form { padding: 24px; }
  .buy-price { font-size: 40px; }
  .buy-title { font-size: 26px; }

  .hero { padding: 60px 0 40px; }
  .pain-section, .inside-section, .testimonials-section, .buy-section { padding: 70px 0; }
}

@media (max-width: 480px) {
  .trust-inner { gap: 16px; }
  .trust-badge { font-size: 12px; }
  .stats-row { max-width: 100%; }
  .section-title { font-size: 30px; }
}
</style>
