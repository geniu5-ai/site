// Planos do Genius (aprovados em 30/nov/2026). Espelho de lib/plans.ts do Genius App (geniu5-ai/genius-app):
// mude os dois juntos. O preço que vale é o do checkout no App; aqui é só vitrine.

export const APP_URL = 'https://app.geniusapp.pro'
export const SALES_EMAIL = 'suporte@geniusapp.pro'

export type PlanKey = 'por_lead' | 'essencial' | 'profissional' | 'escala'
export type Interval = 'monthly' | 'yearly'

export type SitePlan = {
  key: PlanKey
  name: string
  tagline: string
  /** Centavos. null = por proposta. */
  monthlyCents: number | null
  yearlyCents: number | null
  setupCents: number
  highlights: string[]
  featured?: boolean
}

export const LAUNCH = { percentOff: 30, months: 3 } as const

export const PLANS: SitePlan[] = [
  {
    key: 'por_lead',
    name: 'Por Lead',
    tagline: 'Pague só pelos leads que chegarem',
    monthlyCents: 14_700,
    yearlyCents: null,
    setupCents: 0,
    highlights: [
      'R$ 5,90 por lead novo, mínimo de R$ 147 com 25 leads',
      'Até 2 profissionais e 20 itens no catálogo',
      'Você configura pelo App, sem implantação'
    ]
  },
  {
    key: 'essencial',
    name: 'Essencial',
    tagline: 'Consultório, clínica ou escritório pequeno',
    monthlyCents: 69_700,
    yearlyCents: 697_000,
    setupCents: 69_700,
    featured: true,
    highlights: [
      'Até 250 leads novos por mês',
      'Até 4 profissionais e 50 itens no catálogo',
      'Configurado pela equipe Genius',
      'Lead extra a R$ 2,50, sem pausar o atendimento'
    ]
  },
  {
    key: 'profissional',
    name: 'Profissional',
    tagline: 'Clínicas e escritórios com várias especialidades',
    monthlyCents: 129_700,
    yearlyCents: 1_297_000,
    setupCents: 129_700,
    highlights: [
      'Até 700 leads novos por mês',
      'Até 15 profissionais e 200 itens no catálogo',
      'Configurado pela equipe Genius, com Manager',
      'Lead extra a R$ 2,50, sem pausar o atendimento'
    ]
  },
  {
    key: 'escala',
    name: 'Escala',
    tagline: 'Redes, várias unidades e alto volume',
    monthlyCents: null,
    yearlyCents: null,
    setupCents: 0,
    highlights: [
      'A partir de R$ 2.497 por mês',
      '2.000+ leads novos por mês',
      'Sem limite de profissionais e catálogo',
      'Equipe dedicada'
    ]
  }
]

export function launchCents(cents: number): number {
  return Math.floor((cents * (100 - LAUNCH.percentOff)) / 100)
}

export function formatBRL(cents: number): string {
  const reais = cents / 100
  const inteiro = Number.isInteger(reais)
  return `R$ ${reais.toLocaleString('pt-BR', { minimumFractionDigits: inteiro ? 0 : 2, maximumFractionDigits: 2 })}`
}

export function registerUrl(plan: PlanKey, launch: boolean): string {
  const params = new URLSearchParams({ plan })
  if (launch) params.set('offer', 'lancamento')
  return `${APP_URL}/register?${params.toString()}`
}

export const ESCALA_CONTACT = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent('Plano Escala do Genius')}`
