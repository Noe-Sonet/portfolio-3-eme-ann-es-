<script setup>
import { reactive, ref } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import { profile, planetById } from '../data/portfolio.js'
import { unlock } from '../store/exploration.js'

const planet = planetById('contact')

// TODO : créer un formulaire gratuit sur https://formspree.io et coller
// l'URL ici (ex. 'https://formspree.io/f/xxxxxxx').
// Tant que c'est vide, le formulaire ouvre la messagerie du visiteur.
const FORM_ENDPOINT = ''

const form = reactive({ name: '', email: '', company: '', message: '' })
const errors = reactive({})
const state = ref('idle') // idle | sending | sent | error

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Indiquez votre nom.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Adresse e-mail invalide.'
  if (form.message.trim().length < 10) errors.message = 'Votre message doit faire au moins 10 caractères.'
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) {
    document.getElementById(`f-${Object.keys(errors)[0]}`)?.focus()
    return
  }

  if (!FORM_ENDPOINT) {
    const subject = encodeURIComponent(
      `Contact portfolio — ${form.name}${form.company ? ' (' + form.company + ')' : ''}`,
    )
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    state.value = 'sent'
    unlock('signal')
    return
  }

  state.value = 'sending'
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(form),
    })
    if (!res.ok) throw new Error()
    state.value = 'sent'
    unlock('signal')
    Object.assign(form, { name: '', email: '', company: '', message: '' })
  } catch {
    state.value = 'error'
  }
}
</script>

<template>
  <div class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <PageHeader
        planet="contact"
        lead="Un stage, un projet ou une simple question ? Envoyez-moi un signal, je réponds rapidement."
      />

      <div class="contact">
        <aside class="info" v-reveal>
          <p class="info__welcome">
            Je recherche un <strong>stage de 14 à 16 semaines</strong> à partir du
            <strong>11 janvier 2027</strong>. Je suis disponible pour un échange, en visio ou en personne.
          </p>

          <ul class="info__list">
            <li>
              <span class="mono">E-mail</span>
              <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
            </li>
            <li>
              <span class="mono">GitHub</span>
              <a :href="profile.github" target="_blank" rel="noopener">
                github.com/Noe-Sonet<span class="sr-only"> (nouvel onglet)</span>
              </a>
            </li>
            <li v-if="profile.linkedin">
              <span class="mono">LinkedIn</span>
              <a :href="profile.linkedin" target="_blank" rel="noopener">
                Mon profil<span class="sr-only"> (nouvel onglet)</span>
              </a>
            </li>
            <li>
              <span class="mono">Secteur</span>
              <span>{{ profile.location }}</span>
            </li>
          </ul>

          <a class="btn btn--primary" :href="profile.cv" download>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Télécharger mon CV (PDF)
          </a>
        </aside>

        <form class="form panel panel--hud" novalidate @submit.prevent="submit" v-reveal="120">
          <p class="form__head mono">◎ Canal de transmission ouvert</p>

          <div class="form__row">
            <div class="field">
              <label for="f-name">Nom <span aria-hidden="true">*</span></label>
              <input
                id="f-name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                required
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? 'e-name' : undefined"
              />
              <p v-if="errors.name" id="e-name" class="field__error">{{ errors.name }}</p>
            </div>
            <div class="field">
              <label for="f-company">Entreprise <span class="field__opt">(facultatif)</span></label>
              <input id="f-company" v-model="form.company" type="text" autocomplete="organization" />
            </div>
          </div>

          <div class="field">
            <label for="f-email">E-mail <span aria-hidden="true">*</span></label>
            <input
              id="f-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              required
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'e-email' : undefined"
            />
            <p v-if="errors.email" id="e-email" class="field__error">{{ errors.email }}</p>
          </div>

          <div class="field">
            <label for="f-message">Message <span aria-hidden="true">*</span></label>
            <textarea
              id="f-message"
              v-model="form.message"
              rows="5"
              required
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'e-message' : undefined"
            ></textarea>
            <p v-if="errors.message" id="e-message" class="field__error">{{ errors.message }}</p>
          </div>

          <p class="form__legal">
            <span aria-hidden="true">*</span> Champs obligatoires. Vos données servent uniquement à vous
            répondre : elles ne sont ni stockées ni partagées.
          </p>

          <button class="btn btn--primary form__submit" type="submit" :disabled="state === 'sending'">
            {{ state === 'sending' ? 'Transmission…' : 'Envoyer le signal' }}
          </button>

          <p class="form__status" role="status" aria-live="polite">
            <span v-if="state === 'sent'" class="ok">Signal envoyé, merci ! Je vous réponds très vite.</span>
            <span v-else-if="state === 'error'" class="ko">
              L'envoi a échoué. Écrivez-moi directement à {{ profile.email }}.
            </span>
          </p>
        </form>
      </div>

      <NextDestination planet="contact" />
    </div>
  </div>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
}
.info__welcome {
  font-size: 1.12rem;
  margin-bottom: 24px;
}
.info__welcome strong {
  color: var(--accent);
}
.info__list {
  list-style: none;
  margin: 0 0 28px;
  padding: 0;
}
.info__list li {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  border-bottom: 1px dashed var(--line-strong);
  overflow-wrap: anywhere;
}
.info__list .mono {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ink-soft);
}
.info__list a {
  font-weight: 500;
}

.form {
  padding: clamp(20px, 4vw, 34px);
}
.form__head {
  margin: 0 0 22px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.field {
  margin-bottom: 18px;
}
.field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  font-size: 0.95rem;
}
.field label span[aria-hidden],
.form__legal span[aria-hidden] {
  color: var(--accent);
}
.field__opt {
  font-weight: 400;
  font-size: 0.85rem;
  color: var(--ink-soft);
}
.field input,
.field textarea {
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  font: inherit;
  font-size: 1rem;
  color: var(--ink);
  background: rgba(6, 9, 20, 0.8);
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.field textarea {
  resize: vertical;
}
.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 30%, transparent);
}
.field [aria-invalid='true'] {
  border-color: var(--danger);
}
.field__error {
  margin: 6px 0 0;
  font-size: 0.85rem;
  color: var(--danger);
}
.form__legal {
  font-size: 0.82rem;
  color: var(--ink-soft);
}
.form__submit {
  width: 100%;
}
.form__submit:disabled {
  opacity: 0.6;
  cursor: wait;
}
.form__status {
  min-height: 1.5em;
  margin: 14px 0 0;
  text-align: center;
}
.ok {
  color: var(--ok);
}
.ko {
  color: var(--danger);
}

@media (max-width: 900px) {
  .contact {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 520px) {
  .form__row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
