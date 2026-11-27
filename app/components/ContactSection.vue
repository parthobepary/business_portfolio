<script setup lang="ts">
import {
  Mail,
  Phone,
  MessageCircle,
  Copy,
  Check,
  Send,
  AlertCircle,
  Github,
  Linkedin,
  Facebook,
  MapPin,
} from 'lucide-vue-next'
import { site } from '~/data/site'
import { projectTypes, budgetRanges } from '~/data/experience'

const iconFor = { Github, Linkedin, Facebook }

/* ------------------------------------------------------------------ *
 * Contact form — 100% client side.
 * Submitting builds an RFC-compliant mailto: URL and hands it to the
 * visitor's own mail app. Nothing is sent, stored or posted anywhere.
 * ------------------------------------------------------------------ */

interface FormState {
  name: string
  email: string
  projectType: string
  budget: string
}

const form = reactive<FormState>({
  name: '',
  email: '',
  projectType: '',
  budget: '',
})

const errors = reactive<Record<keyof FormState, string>>({
  name: '',
  email: '',
  projectType: '',
  budget: '',
})

const touched = ref(false)
const status = ref<'idle' | 'opened'>('idle')

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(): boolean {
  errors.name = form.name.trim().length < 2 ? 'Please enter your name.' : ''
  errors.email = !form.email.trim()
    ? 'Please enter your email.'
    : !emailPattern.test(form.email.trim())
      ? 'That email address does not look right.'
      : ''
  errors.projectType = !form.projectType ? 'Please choose a project type.' : ''
  errors.budget = !form.budget ? 'Please choose a budget range.' : ''

  return Object.values(errors).every((e) => !e)
}

const subject = computed(
  () => `New project enquiry — ${form.projectType || 'Web development'} (${form.name || 'Website'})`,
)

const body = computed(
  () =>
    `Hi Partho,\n\n` +
    `Name: ${form.name}\n` +
    `Email: ${form.email}\n` +
    `Project type: ${form.projectType}\n` +
    `Budget: ${form.budget}\n\n` +
    `Project details:\n` +
    `(write your message here)\n\n` +
    `— Sent from your portfolio contact form`,
)

const mailtoUrl = computed(
  () =>
    `mailto:${site.email}` +
    `?subject=${encodeURIComponent(subject.value)}` +
    `&body=${encodeURIComponent(body.value)}`,
)

function onSubmit() {
  touched.value = true
  if (!validate()) return

  // Opens the visitor's default mail application with everything prefilled.
  window.location.href = mailtoUrl.value
  status.value = 'opened'
}

/* ---------------------------- clipboard --------------------------- */

const copiedEmail = ref(false)
const copiedMessage = ref(false)

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers without the async clipboard API.
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

async function copyEmail() {
  if (await copyText(site.email)) {
    copiedEmail.value = true
    setTimeout(() => (copiedEmail.value = false), 2000)
  }
}

async function copyMessage() {
  if (await copyText(`${subject.value}\n\n${body.value}`)) {
    copiedMessage.value = true
    setTimeout(() => (copiedMessage.value = false), 2000)
  }
}

/* ------------------------- direct channels ------------------------ */

const whatsappUrl = computed(() => {
  const text = form.name
    ? `Hi Partho, I'm ${form.name}.${
        form.projectType ? ` I need help with: ${form.projectType}.` : ''
      }${form.budget ? ` Budget: ${form.budget}.` : ''}`
    : "Hi Partho, I'd like to discuss a project."
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
})

const channels = computed(() => [
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    hint: 'Best for detailed briefs',
  },
  {
    icon: Phone,
    label: 'Call',
    value: site.phone,
    href: `tel:${site.phoneIntl}`,
    hint: 'Direct call',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: site.phone,
    href: whatsappUrl.value,
    hint: 'Fastest reply',
  },
])

const nextSteps = [
  'You send the details — name, project type and budget, plus whatever you want to explain in the email.',
  'I read it and reply with questions, or with what I think the right approach is.',
  'We agree on scope, timeline and price before any work starts.',
]

const inputClass =
  'w-full rounded-xl border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-fg-muted/70 focus:border-brand-500'
</script>

<template>
  <section id="contact" class="section-y relative">
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        class="absolute bottom-0 left-1/2 h-[26rem] w-[44rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[130px]"
      />
    </div>

    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Contact"
        title="Let's build something"
        description="Tell me what you need and I'll come back with a plan, a timeline and a price. No obligation."
      />

      <div class="mt-6 grid sm:mt-7 gap-4 sm:gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <!-- Direct channels -->
        <div class="flex flex-col gap-3 sm:gap-4">
          <a
            v-for="(channel, i) in channels"
            :key="channel.label"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 450, delay: i * 100 } }"
            :href="channel.href"
            :target="channel.label === 'WhatsApp' ? '_blank' : undefined"
            :rel="channel.label === 'WhatsApp' ? 'noopener noreferrer' : undefined"
            class="surface-card glow-border group flex items-center gap-3.5 p-4 transition-transform hover:-translate-y-0.5 sm:gap-4 sm:p-5"
          >
            <span
              class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-400 transition-transform group-hover:scale-110"
            >
              <component :is="channel.icon" class="h-5 w-5" />
            </span>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                {{ channel.label }}
              </div>
              <div class="truncate text-sm font-semibold">{{ channel.value }}</div>
              <div class="mt-0.5 text-xs text-fg-muted">{{ channel.hint }}</div>
            </div>
          </a>

          <!-- Copy email -->
          <button
            type="button"
            class="focus-ring surface-card flex items-center justify-center gap-2 p-4 text-sm font-semibold transition-colors hover:border-brand-500"
            @click="copyEmail"
          >
            <component :is="copiedEmail ? Check : Copy" class="h-4 w-4" :class="copiedEmail ? 'text-emerald-400' : ''" />
            {{ copiedEmail ? 'Email copied!' : 'Copy email address' }}
          </button>

          <div class="surface-card flex items-center justify-between gap-3 p-5">
            <div class="flex items-center gap-2 text-sm text-fg-muted">
              <MapPin class="h-4 w-4" />
              {{ site.location }}
            </div>
            <div class="flex gap-2">
              <a
                v-for="s in site.socials"
                :key="s.name"
                :href="s.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="s.name"
                class="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-line text-fg-muted transition-colors hover:border-brand-500 hover:text-fg"
              >
                <component :is="iconFor[s.icon as keyof typeof iconFor]" class="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <!-- Form -->
        <form
          v-motion
          :initial="{ opacity: 0, y: 26 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 520 } }"
          class="surface-card glow-border p-5 sm:p-7"
          novalidate
          @submit.prevent="onSubmit"
        >
          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="name" class="mb-2 block text-sm font-semibold">Name</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="Your name"
                :class="[inputClass, errors.name && touched ? 'border-red-500' : 'border-line']"
                @blur="touched && validate()"
              />
              <p v-if="errors.name && touched" class="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle class="h-3.5 w-3.5" />{{ errors.name }}
              </p>
            </div>

            <div>
              <label for="email" class="mb-2 block text-sm font-semibold">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="you@company.com"
                :class="[inputClass, errors.email && touched ? 'border-red-500' : 'border-line']"
                @blur="touched && validate()"
              />
              <p v-if="errors.email && touched" class="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle class="h-3.5 w-3.5" />{{ errors.email }}
              </p>
            </div>

            <div>
              <label for="projectType" class="mb-2 block text-sm font-semibold">Project type</label>
              <select
                id="projectType"
                v-model="form.projectType"
                :class="[inputClass, errors.projectType && touched ? 'border-red-500' : 'border-line']"
                @change="touched && validate()"
              >
                <option value="" disabled>Select a type…</option>
                <option v-for="type in projectTypes" :key="type" :value="type">{{ type }}</option>
              </select>
              <p v-if="errors.projectType && touched" class="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle class="h-3.5 w-3.5" />{{ errors.projectType }}
              </p>
            </div>

            <div>
              <label for="budget" class="mb-2 block text-sm font-semibold">Budget</label>
              <select
                id="budget"
                v-model="form.budget"
                :class="[inputClass, errors.budget && touched ? 'border-red-500' : 'border-line']"
                @change="touched && validate()"
              >
                <option value="" disabled>Select a range…</option>
                <option v-for="range in budgetRanges" :key="range" :value="range">{{ range }}</option>
              </select>
              <p v-if="errors.budget && touched" class="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle class="h-3.5 w-3.5" />{{ errors.budget }}
              </p>
            </div>

          </div>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              class="focus-ring group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-transform hover:-translate-y-0.5"
            >
              <Send class="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              Open in my email app
            </button>

            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="focus-ring inline-flex items-center gap-2 rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold transition-colors hover:border-brand-500"
            >
              <MessageCircle class="h-4 w-4" />
              Send on WhatsApp
            </a>
          </div>

          <!-- Honest status messaging: nothing is "sent" by this site. -->
          <p class="mt-4 text-xs leading-relaxed text-fg-muted">
            This form has no backend. Submitting opens your own email app with these details filled in —
            write your project details there and hit send. Nothing is stored here.
          </p>

          <div class="mt-6 border-t border-line pt-5">
            <h3 class="font-display text-xs font-bold uppercase tracking-wider text-fg-muted">
              What happens next
            </h3>
            <ol class="mt-3.5 space-y-3">
              <li v-for="(step, i) in nextSteps" :key="step" class="flex items-start gap-3">
                <span
                  class="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-surface-2 font-mono text-[11px] font-semibold text-brand-400"
                >
                  {{ i + 1 }}
                </span>
                <span class="text-sm leading-relaxed text-fg-muted">{{ step }}</span>
              </li>
            </ol>
          </div>

          <Transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
          >
            <div
              v-if="status === 'opened'"
              class="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
            >
              <p class="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <Check class="h-4 w-4" />
                Your email app should have opened
              </p>
              <p class="mt-1.5 text-xs leading-relaxed text-fg-muted">
                Nothing has been sent yet — add your project details and press send in your mail
                client. If no app opened, copy the details below and email them to
                <span class="font-semibold text-fg">{{ site.email }}</span
                >, or message me on WhatsApp.
              </p>
              <div class="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  class="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold transition-colors hover:border-brand-500"
                  @click="copyMessage"
                >
                  <component :is="copiedMessage ? Check : Copy" class="h-3.5 w-3.5" />
                  {{ copiedMessage ? 'Details copied!' : 'Copy details' }}
                </button>
                <button
                  type="button"
                  class="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold transition-colors hover:border-brand-500"
                  @click="copyEmail"
                >
                  <component :is="copiedEmail ? Check : Copy" class="h-3.5 w-3.5" />
                  {{ copiedEmail ? 'Email copied!' : 'Copy email address' }}
                </button>
              </div>
            </div>
          </Transition>
        </form>
      </div>
    </div>
  </section>
</template>
