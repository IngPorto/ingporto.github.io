'use client';

import { useForm, ValidationError } from '@formspree/react';
import { SITE_META, type Locale } from '@/data/site';

interface ContactFormProps {
  locale: Locale;
}

export function ContactForm({ locale }: ContactFormProps) {
  const [state, handleSubmit] = useForm(SITE_META.formspreeId);
  const isEs = locale === 'es';

  if (state.succeeded) {
    return (
      <div className="rounded-[4px] border border-success bg-carbon-elevated p-6 text-cream">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-success">
          {isEs ? 'MENSAJE RECIBIDO' : 'MESSAGE RECEIVED'}
        </p>
        <p className="mt-2 text-base leading-[1.6] text-cream">
          {isEs
            ? 'Gracias. Te respondo al correo que dejaste.'
            : 'Thanks. I’ll reply to the email you left.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-stone"
        >
          {isEs ? 'Nombre' : 'Name'}
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          placeholder={isEs ? 'Tu nombre' : 'Your name'}
          className="mt-2 w-full rounded-[4px] border border-carbon-border bg-carbon-elevated px-4 py-3 text-base text-cream placeholder:text-graphite focus:border-cream focus:outline-none"
        />
        <ValidationError
          prefix="Name"
          field="name"
          errors={state.errors}
          className="mt-1.5 block font-mono text-xs text-error"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-stone"
        >
          {isEs ? 'Correo electrónico' : 'Email'}
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          placeholder={isEs ? 'nombre@empresa.com' : 'name@company.com'}
          className="mt-2 w-full rounded-[4px] border border-carbon-border bg-carbon-elevated px-4 py-3 text-base text-cream placeholder:text-graphite focus:border-cream focus:outline-none"
        />
        <ValidationError
          prefix="Email"
          field="email"
          errors={state.errors}
          className="mt-1.5 block font-mono text-xs text-error"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-stone"
        >
          {isEs ? 'Mensaje' : 'Message'}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder={
            isEs
              ? '¿En qué te puedo ayudar?'
              : 'What can I help with?'
          }
          className="mt-2 w-full rounded-[4px] border border-carbon-border bg-carbon-elevated px-4 py-3 text-base text-cream placeholder:text-graphite focus:border-cream focus:outline-none"
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="mt-1.5 block font-mono text-xs text-error"
        />
      </div>

      <ValidationError
        errors={state.errors}
        className="block font-mono text-xs text-error"
      />

      <button
        type="submit"
        disabled={state.submitting}
        className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[4px] bg-cream px-6 text-sm font-medium text-carbon transition-colors hover:bg-sand disabled:opacity-50"
      >
        <span>
          {state.submitting
            ? isEs
              ? 'Enviando...'
              : 'Sending...'
            : isEs
              ? 'Enviar mensaje'
              : 'Send message'}
        </span>
      </button>
    </form>
  );
}
