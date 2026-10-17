"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { submitContact } from "@/app/contacto/actions";
import { ErrorIcon } from "@/components/ui/ErrorIcon";
import { contactPage, serviceOptions } from "@/content/contacto";
import {
  HONEYPOT_FIELD,
  getFieldErrors,
  readContactForm,
  validateContact,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormState,
} from "@/lib/contact-schema";

const { form, errors, success, whatsapp } = contactPage;
const initialState: ContactFormState = { status: "idle" };

// Orden visual de los campos: al fallar la validación, el foco va al primero
// con error, no al último que se validó.
const fieldOrder: ContactField[] = [
  "name",
  "email",
  "phone",
  "company",
  "service",
  "message",
  "consent",
];

// Borde en fg-muted (4,96:1 en claro, 6,59:1 en oscuro): WCAG pide 3:1 al
// contorno de un campo, y un borde fg/10 no llega.
const inputClass =
  "mt-2 block w-full rounded-lg border border-fg-muted bg-surface px-4 py-3 text-lg placeholder:text-fg-muted aria-invalid:border-2 aria-invalid:border-danger";
const labelClass = "block font-display text-lg font-medium";
const hintClass = "mt-1 text-lg text-fg-muted";
// danger (6,47:1 en claro, 5,09:1 en oscuro), nunca magenta: el magenta es el
// botón de enviar. El error lleva además icono y texto, para no depender solo
// del color.
const errorClass = "mt-2 flex gap-2 text-lg font-bold text-danger";
const errorIconClass = "mt-1 size-5 shrink-0";
const whatsappButtonClass =
  "mt-6 inline-flex rounded-full border-2 border-fg px-6 py-3 font-display text-lg font-medium hover:bg-surface";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  // null mientras el navegador no haya validado nada: entonces mandan los
  // errores que devolvió el servidor (el caso sin JavaScript).
  const [clientErrors, setClientErrors] = useState<ContactFieldErrors | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  // Al enviar, el formulario desaparece. Se mueve el foco al titular del
  // éxito para que un lector de pantalla anuncie qué pasó.
  useEffect(() => {
    if (state.status === "success") {
      successHeadingRef.current?.focus();
    }
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="rounded-lg border-t-4 border-brand-cyan bg-surface-muted p-6 sm:p-8">
        <h2 ref={successHeadingRef} tabIndex={-1} className="font-display text-3xl font-bold">
          {success.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed">{success.text}</p>
        {/* Enlace externo: <a>, porque next/link es solo para rutas internas. */}
        <a href={whatsapp.href} className={whatsappButtonClass}>
          {whatsapp.label}
        </a>
      </div>
    );
  }

  const serverErrors = state.status === "invalid" ? state.fieldErrors : {};
  const shownErrors = clientErrors ?? serverErrors;
  // Si el servidor rechazó el envío, se recupera lo escrito para no perderlo.
  const values = state.status === "invalid" || state.status === "error" ? state.values : null;

  function errorFor(field: ContactField): string | undefined {
    return shownErrors[field]?.[0];
  }

  // aria-describedby une el campo con su pista y su error: el lector de
  // pantalla los lee al entrar en el campo.
  function describedBy(field: ContactField, hasHint: boolean): string | undefined {
    const ids = [hasHint ? `${field}-pista` : null, errorFor(field) ? `${field}-error` : null];
    return ids.filter(Boolean).join(" ") || undefined;
  }

  function renderError(field: ContactField) {
    const message = errorFor(field);
    return message ? (
      <p id={`${field}-error`} className={errorClass}>
        <ErrorIcon className={errorIconClass} />
        <span>{message}</span>
      </p>
    ) : null;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    const result = validateContact(readContactForm(new FormData(event.currentTarget)));
    if (result.success) {
      // Todo bien: se deja seguir hacia la Server Action.
      setClientErrors(null);
      return;
    }
    // preventDefault también detiene la acción del formulario: no se llama
    // al servidor con datos que ya sabemos que son inválidos.
    event.preventDefault();
    const fieldErrors = getFieldErrors(result.error);
    setClientErrors(fieldErrors);

    const firstInvalid = fieldOrder.find((field) => fieldErrors[field]);
    const element = firstInvalid ? event.currentTarget.elements.namedItem(firstInvalid) : null;
    if (element instanceof HTMLElement) {
      element.focus();
    }
  }

  // Al corregir un campo, su error desaparece; los demás siguen visibles.
  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const target = event.target;
    if (
      !(target instanceof HTMLInputElement) &&
      !(target instanceof HTMLTextAreaElement) &&
      !(target instanceof HTMLSelectElement)
    ) {
      return;
    }
    const field = fieldOrder.find((name) => name === target.name);
    if (!field || !shownErrors[field]) return;

    const remaining = { ...shownErrors };
    delete remaining[field];
    setClientErrors(remaining);
  }

  const optional = (
    <span className="font-sans font-normal text-fg-muted"> ({form.optionalLabel})</span>
  );

  return (
    // noValidate: los mensajes los pone el esquema, en tuteo y con el mismo
    // tono que el resto del sitio, en vez de los globos genéricos del navegador.
    <form
      action={formAction}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      className="relative space-y-6"
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          {form.fields.name.label}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          defaultValue={values?.name}
          aria-invalid={errorFor("name") ? true : undefined}
          aria-describedby={describedBy("name", false)}
          className={inputClass}
        />
        {renderError("name")}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          {form.fields.email.label}
        </label>
        <p id="email-pista" className={hintClass}>
          {form.fields.email.hint}
        </p>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values?.email}
          aria-invalid={errorFor("email") ? true : undefined}
          aria-describedby={describedBy("email", true)}
          className={inputClass}
        />
        {renderError("email")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            {form.fields.phone.label}
            {optional}
          </label>
          <p id="phone-pista" className={hintClass}>
            {form.fields.phone.hint}
          </p>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={values?.phone}
            aria-invalid={errorFor("phone") ? true : undefined}
            aria-describedby={describedBy("phone", true)}
            className={inputClass}
          />
          {renderError("phone")}
        </div>

        {/* La pista del teléfono empuja su campo hacia abajo; sm:self-end
            alinea el campo de empresa con él en vez de dejarlo más arriba. */}
        <div className="sm:self-end">
          <label htmlFor="company" className={labelClass}>
            {form.fields.company.label}
            {optional}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            defaultValue={values?.company}
            aria-invalid={errorFor("company") ? true : undefined}
            aria-describedby={describedBy("company", false)}
            className={inputClass}
          />
          {renderError("company")}
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          {form.fields.service.label}
          {optional}
        </label>
        <select
          id="service"
          name="service"
          defaultValue={values?.service ?? ""}
          aria-invalid={errorFor("service") ? true : undefined}
          aria-describedby={describedBy("service", false)}
          className={inputClass}
        >
          <option value="">{form.fields.service.emptyOption}</option>
          {serviceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {renderError("service")}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {form.fields.message.label}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={form.fields.message.placeholder}
          defaultValue={values?.message}
          aria-invalid={errorFor("message") ? true : undefined}
          aria-describedby={describedBy("message", false)}
          className={inputClass}
        />
        {renderError("message")}
      </div>

      {/* Campo trampa: fuera de la pantalla, fuera del orden de tabulación y
          oculto para lectores de pantalla. Una persona nunca lo llena. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>No llenes este campo</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex gap-3">
          {/* Nunca marcada por defecto: la autorización tiene que ser expresa. */}
          <input
            id="consent"
            name="consent"
            type="checkbox"
            defaultChecked={values?.consent ?? false}
            aria-invalid={errorFor("consent") ? true : undefined}
            aria-describedby={describedBy("consent", false)}
            className="mt-1 size-5 shrink-0 accent-fg-accent"
          />
          <label htmlFor="consent" className="text-lg leading-relaxed">
            {form.consent.before}
            {/* En otra pestaña, para no perder lo que ya se escribió. */}
            <Link
              href={form.consent.link.href}
              target="_blank"
              className="font-bold text-fg-accent underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-fg"
            >
              {form.consent.link.label}
              <span className="sr-only">{form.consent.newTabNotice}</span>
            </Link>
            {form.consent.after}
          </label>
        </div>
        {renderError("consent")}
      </div>

      {/* Si el envío falla, el visitante no puede quedarse sin salida: el
          aviso trae el WhatsApp y el formulario conserva lo que escribió. */}
      {state.status === "error" && !pending && (
        <div role="alert" className="rounded-lg border-l-4 border-danger bg-surface-muted p-5">
          <p className="flex gap-2 text-lg font-bold leading-relaxed">
            <ErrorIcon className={`${errorIconClass} text-danger`} />
            <span>{errors.server}</span>
          </p>
          <a href={whatsapp.href} className={whatsappButtonClass}>
            {whatsapp.label}
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex rounded-full bg-brand-magenta px-6 py-3 font-display text-lg font-medium text-white hover:brightness-90 disabled:cursor-wait"
      >
        {pending ? form.pendingLabel : form.submitLabel}
      </button>
    </form>
  );
}
