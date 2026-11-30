<script setup lang="ts">
import {
  ESCALA_CONTACT,
  formatBRL,
  type Interval,
  LAUNCH,
  launchCents,
  PLANS,
  registerUrl,
  type SitePlan
} from '~/utils/plans'

const props = withDefaults(defineProps<{ launch?: boolean }>(), { launch: false })

const interval = ref<Interval>('monthly')
const sectionRef = ref<HTMLElement | null>(null)

// A oferta de lançamento vale só no mensal (o anual já tem 2 meses grátis).
const offerOn = computed(() => props.launch && interval.value === 'monthly')

function listPrice(plan: SitePlan): number | null {
  return interval.value === 'yearly' ? plan.yearlyCents : plan.monthlyCents
}

function price(plan: SitePlan): number | null {
  const base = listPrice(plan)
  if (base === null) return null
  return offerOn.value ? launchCents(base) : base
}

function setupLabel(plan: SitePlan): string {
  if (plan.key === 'escala') return 'Implantação inclusa na proposta'
  if (plan.setupCents === 0) return 'Sem implantação'
  if (interval.value === 'yearly') return 'Implantação grátis no anual'
  const setup = offerOn.value ? launchCents(plan.setupCents) : plan.setupCents
  return `+ ${formatBRL(setup)} de implantação, uma vez`
}

function ctaHref(plan: SitePlan): string {
  return plan.key === 'escala' ? ESCALA_CONTACT : registerUrl(plan.key, props.launch)
}

onMounted(async () => {
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)
  gsap.fromTo(
    sectionRef.value?.querySelectorAll('.price-card') ?? [],
    { y: 30, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 75%' }
    }
  )
})
</script>

<template>
  <section
    id="precos"
    ref="sectionRef"
    class="relative px-6 py-24"
  >
    <div class="mx-auto max-w-7xl">
      <div class="mx-auto mb-12 max-w-2xl text-center">
        <div
          v-if="launch"
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400"
        >
          <span class="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Lançamento: {{ LAUNCH.percentOff }}% off por {{ LAUNCH.months }} meses
        </div>
        <h2
          class="display mb-4 leading-[.95] tracking-tight text-white"
          style="font-size: clamp(2.2rem, 5vw, 3.8rem);"
        >
          Um agente que <span class="g-text">fecha venda</span>,<br class="hidden sm:block">
          com preço que cabe na clínica
        </h2>
        <p
          class="text-lg leading-relaxed text-slate-300"
          style="font-weight:300;"
        >
          Um agente por empresa. O plano acompanha o seu tamanho: profissionais, catálogo e leads novos no mês.
          Passou da franquia, o agente continua atendendo.
        </p>
      </div>

      <div class="mb-10 flex justify-center">
        <div
          class="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[.03] p-1"
          role="group"
          aria-label="Periodicidade"
        >
          <button
            type="button"
            class="rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
            :class="interval === 'monthly' ? 'bg-emerald-500 text-black' : 'text-slate-400 hover:text-white'"
            :aria-pressed="interval === 'monthly'"
            @click="interval = 'monthly'"
          >
            Mensal
          </button>
          <button
            type="button"
            class="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
            :class="interval === 'yearly' ? 'bg-emerald-500 text-black' : 'text-slate-400 hover:text-white'"
            :aria-pressed="interval === 'yearly'"
            @click="interval = 'yearly'"
          >
            Anual
            <span
              class="rounded-full px-2 py-0.5 text-[10px] font-bold"
              :class="interval === 'yearly' ? 'bg-black/15 text-black' : 'bg-emerald-500/15 text-emerald-400'"
            >2 meses grátis</span>
          </button>
        </div>
      </div>

      <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="plan in PLANS"
          :key="plan.key"
          class="price-card relative flex flex-col rounded-2xl border p-6"
          :class="plan.featured
            ? 'border-emerald-500/50 bg-emerald-500/[.06] shadow-[0_0_60px_-20px_rgba(16,185,129,.45)]'
            : 'border-white/10 bg-white/[.02]'"
        >
          <span
            v-if="plan.featured"
            class="absolute -top-3 left-6 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-black"
          >Mais escolhido</span>

          <h3 class="display text-xl text-white">
            {{ plan.name }}
          </h3>
          <p class="mt-1 min-h-[2.5rem] text-sm text-slate-400">
            {{ plan.tagline }}
          </p>

          <div class="mt-5 min-h-[5.5rem]">
            <template v-if="plan.key === 'escala'">
              <p class="text-xs text-slate-500">
                a partir de
              </p>
              <p class="display text-4xl text-white">
                R$ 2.497<span class="ml-1 text-sm font-normal text-slate-500">/mês</span>
              </p>
              <p class="mt-1 text-xs text-slate-500">
                Proposta sob medida
              </p>
            </template>
            <template v-else-if="price(plan) === null">
              <p class="display text-2xl text-slate-500">
                Só no mensal
              </p>
              <p class="mt-1 text-xs text-slate-500">
                Troque para Mensal para ver o preço
              </p>
            </template>
            <template v-else>
              <p
                v-if="offerOn"
                class="text-sm text-slate-500 line-through"
              >
                {{ formatBRL(listPrice(plan) ?? 0) }}
              </p>
              <p class="display text-4xl text-white">
                {{ formatBRL(price(plan) ?? 0) }}<span class="ml-1 text-sm font-normal text-slate-500">/{{ interval === 'yearly' ? 'ano' : 'mês' }}</span>
              </p>
              <p class="mt-1 text-xs text-slate-500">
                <template v-if="interval === 'yearly'">
                  Equivale a {{ formatBRL(Math.round((price(plan) ?? 0) / 12)) }}/mês
                </template>
                <template v-else-if="offerOn">
                  Nos {{ LAUNCH.months }} primeiros meses
                </template>
                <template v-else>
                  {{ plan.key === 'por_lead' ? 'Mínimo mensal' : 'Por mês' }}
                </template>
              </p>
            </template>
          </div>

          <p class="mt-3 text-xs text-slate-400">
            {{ setupLabel(plan) }}
          </p>

          <ul class="mt-5 flex-1 space-y-2.5">
            <li
              v-for="item in plan.highlights"
              :key="item"
              class="flex gap-2 text-sm leading-snug text-slate-300"
            >
              <span class="font-bold text-emerald-500">✓</span>
              <span>{{ item }}</span>
            </li>
          </ul>

          <a
            :href="ctaHref(plan)"
            class="mt-6 block rounded-xl px-5 py-3.5 text-center text-sm font-bold transition-all"
            :class="plan.featured
              ? 'bg-emerald-500 text-black hover:bg-emerald-400'
              : 'border border-white/15 text-white hover:border-white/30 hover:bg-white/5'"
            :aria-disabled="plan.key !== 'escala' && price(plan) === null"
            :tabindex="plan.key !== 'escala' && price(plan) === null ? -1 : undefined"
            :style="plan.key !== 'escala' && price(plan) === null ? 'pointer-events:none;opacity:.4' : undefined"
          >
            {{ plan.key === 'escala' ? 'Falar com a equipe' : 'Começar 5 dias grátis' }}
          </a>
        </article>
      </div>

      <div class="mx-auto mt-10 grid max-w-4xl gap-4 text-sm text-slate-400 sm:grid-cols-3">
        <p>
          <span class="font-semibold text-white">Lead novo</span> é quem escreve pela primeira vez ou volta depois de 90 dias. Conversa com quem já é lead não conta.
        </p>
        <p>
          <span class="font-semibold text-white">Mais de um número?</span> Cada WhatsApp extra da mesma empresa sai por R$ 397/mês no Essencial ou acima.
        </p>
        <p>
          <span class="font-semibold text-white">5 dias grátis</span> na primeira assinatura. Cancele quando quiser, direto no App.
        </p>
      </div>
      <p
        v-if="launch"
        class="mx-auto mt-6 max-w-3xl text-center text-xs text-slate-500"
      >
        Oferta de lançamento: {{ LAUNCH.percentOff }}% de desconto na mensalidade, na implantação e nos leads extras
        dos {{ LAUNCH.months }} primeiros meses do plano mensal. Depois, preço de lista. Não vale para o anual.
      </p>
    </div>
  </section>
</template>
