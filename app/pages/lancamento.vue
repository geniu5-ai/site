<script setup lang="ts">
import { LAUNCH } from '~/utils/plans'

useSeoMeta({
  title: `Genius: ${LAUNCH.percentOff}% off por ${LAUNCH.months} meses no lançamento`,
  description: `Agente de IA que atende e fecha vendas no WhatsApp. No lançamento, ${LAUNCH.percentOff}% de desconto nos ${LAUNCH.months} primeiros meses do plano mensal.`,
  ogTitle: `Genius: ${LAUNCH.percentOff}% off por ${LAUNCH.months} meses`,
  ogDescription: 'Agente de IA que atende e fecha vendas no WhatsApp, com preço de lançamento.'
})

const faq = [
  {
    q: 'O desconto vale para sempre?',
    a: `Não. São ${LAUNCH.percentOff}% na mensalidade, na implantação e nos leads extras durante os ${LAUNCH.months} primeiros meses. Depois, o plano segue no preço de lista.`
  },
  {
    q: 'E se eu passar do limite de leads?',
    a: 'O agente não para. Cada lead novo acima da franquia entra na fatura do mês seguinte (R$ 2,50 no Essencial e no Profissional; R$ 5,90 no Por Lead), também com desconto nos meses da oferta.'
  },
  {
    q: 'Preciso de cartão para testar?',
    a: 'A primeira assinatura da empresa tem 5 dias grátis. O cartão é pedido na assinatura e só é cobrado depois do teste, se você não cancelar.'
  },
  {
    q: 'Vale no plano anual?',
    a: 'Não. O anual já sai com 2 meses grátis e implantação grátis; a oferta de lançamento é só para o mensal.'
  }
]
</script>

<template>
  <main>
    <TheNav />

    <section class="relative overflow-hidden px-6 pb-10 pt-36">
      <div class="absolute inset-0">
        <div class="absolute inset-0 bg-gradient-to-br from-emerald-950/45 via-[#07070f] to-blue-950/35" />
        <div class="absolute left-1/2 top-1/3 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div class="dot-grid pointer-events-none absolute inset-0 opacity-20" />
      </div>
      <div class="relative mx-auto max-w-3xl text-center">
        <div class="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
          <span class="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Oferta de lançamento
        </div>
        <h1
          class="display mb-6 leading-[.93] tracking-tight text-white"
          style="font-size: clamp(2.6rem, 6.5vw, 5.2rem);"
        >
          {{ LAUNCH.percentOff }}% off por {{ LAUNCH.months }} meses<br>
          <span class="g-text">no agente que fecha venda</span>
        </h1>
        <p
          class="mx-auto mb-10 max-w-xl text-xl leading-relaxed text-slate-300"
          style="font-weight:300;"
        >
          O Genius atende no WhatsApp, qualifica, responde preço e agenda. Assine agora e pague {{ 100 - LAUNCH.percentOff }}% do
          valor nos {{ LAUNCH.months }} primeiros meses.
        </p>
        <a
          href="#precos"
          class="glow-green display inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-10 py-5 text-lg font-extrabold text-black transition-all hover:scale-[1.04] hover:bg-emerald-400 active:scale-95"
        >
          Ver os planos com desconto
        </a>
      </div>
    </section>

    <PricingSection launch />

    <section class="px-6 pb-24">
      <div class="mx-auto max-w-3xl">
        <h2 class="display mb-8 text-center text-3xl text-white">
          Perguntas rápidas
        </h2>
        <div class="space-y-3">
          <details
            v-for="item in faq"
            :key="item.q"
            class="group rounded-xl border border-white/10 bg-white/[.02] p-5"
          >
            <summary class="cursor-pointer list-none font-semibold text-white">
              {{ item.q }}
            </summary>
            <p class="mt-3 text-sm leading-relaxed text-slate-400">
              {{ item.a }}
            </p>
          </details>
        </div>
      </div>
    </section>

    <TheFooter />
  </main>
</template>
