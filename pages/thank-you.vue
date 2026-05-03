<template>
  <div class="ty-wrapper">
    <div class="noise-overlay" aria-hidden="true"></div>

    <div class="ty-card">
      <div class="ty-icon">🎉</div>

      <div class="ty-badge">Payment Confirmed</div>

      <h1 class="ty-title">You're In!</h1>

      <p class="ty-sub">
        Check your inbox — your ebook and all bonuses are on their way.<br />
        (Check spam if you don't see it within 2 minutes.)
      </p>

      <div class="ty-ref" v-if="paymentRef">
        <span class="ty-ref-label">Reference:</span>
        <span class="ty-ref-val">{{ paymentRef }}</span>
      </div>

      <div class="ty-checklist">
        <div class="ty-check-item" v-for="item in deliverables" :key="item">
          <span class="ty-check">✓</span>
          <span>{{ item }}</span>
        </div>
      </div>

      <a href="/" class="ty-btn">← Back to Home</a>
    </div>

    <!-- Client-only confetti -->
    <ClientOnly>
      <div class="confetti" aria-hidden="true">
        <div
          class="dot"
          v-for="dot in dots"
          :key="dot.id"
          :style="dot.style"
        ></div>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const paymentRef = computed(() => route.query.ref || "");

const deliverables = [
  "From Chat to Cash – Complete Ebook (PDF)",
  "50 Closing Scripts (Bonus)",
  "Follow-Up Vault – 30 Messages (Bonus)",
  "Ads to WhatsApp Starter Guide (Bonus)",
];

const dots = ref([]);

onMounted(() => {
  if (window.fbq) {
    window.fbq('track', 'Purchase', {
      value: 5000,
      currency: 'NGN'
    });
  }

  dots.value = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    style: {
      "--x": `${Math.random() * 100}%`,
      "--delay": `${(i * 0.15) % 2}s`,
      "--size": `${6 + (i % 8)}px`,
      "--color": ["#00e96e", "#00b8ff", "#fff", "#ffdd57", "#ff6b6b"][i % 5],
      "--duration": `${2 + (i % 3)}s`,
    },
  }));
});

useHead({
  title: "Payment Successful – From Chat to Cash",
});
</script>

<style>
.ty-wrapper {
  min-height: 100vh;
  background: #080c10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  position: relative;
  overflow: hidden;
  font-family: "DM Sans", sans-serif;
  color: #f0f4ff;
}

.noise-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 999;
  opacity: 0.4;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
}

.ty-card {
  background: #0e1420;
  border: 1px solid rgba(0, 233, 110, 0.3);
  border-radius: 32px;
  padding: 60px 48px;
  max-width: 540px;
  width: 100%;
  text-align: center;
  position: relative;
  z-index: 10;
  box-shadow: 0 0 80px rgba(0, 233, 110, 0.1);
  animation: fadeUp 0.6s ease both;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ty-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.ty-badge {
  display: inline-block;
  background: rgba(0, 233, 110, 0.15);
  color: #00e96e;
  border: 1px solid rgba(0, 233, 110, 0.3);
  border-radius: 100px;
  padding: 6px 18px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
}

.ty-title {
  font-family: "Syne", sans-serif;
  font-size: 52px;
  font-weight: 800;
  margin-bottom: 16px;
}

.ty-sub {
  color: #7a8499;
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 28px;
}

.ty-ref {
  background: #080c10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 12px 20px;
  margin-bottom: 32px;
  font-size: 13px;
  display: flex;
  gap: 8px;
  justify-content: center;
}

.ty-ref-label {
  color: #7a8499;
}
.ty-ref-val {
  font-family: monospace;
}

.ty-checklist {
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
  margin-bottom: 36px;
}

.ty-check-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ty-check {
  width: 22px;
  height: 22px;
  background: #00e96e;
  color: #080c10;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ty-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #00e96e;
  color: #080c10;
  font-family: "Syne", sans-serif;
  font-weight: 700;
  border-radius: 14px;
  padding: 14px 28px;
  text-decoration: none;
}

.confetti {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

.dot {
  position: absolute;
  left: var(--x);
  top: -20px;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: var(--color);
  opacity: 0.8;
  animation: fall var(--duration) var(--delay) ease-in infinite;
}

@keyframes fall {
  from {
    transform: translateY(-20px) rotate(0deg);
    opacity: 0.8;
  }
  to {
    transform: translateY(110vh) rotate(720deg);
    opacity: 0;
  }
}

@media (max-width: 480px) {
  .ty-card {
    padding: 40px 24px;
  }
  .ty-title {
    font-size: 38px;
  }
}
</style>
