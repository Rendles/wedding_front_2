"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Heart } from "./icons/Heart";

type InvitedBy = "couple" | "grooms-parents" | "brides-parents";
type Status = "idle" | "submitting" | "success" | "error";

const OPTIONS: { value: InvitedBy; label: string }[] = [
  { value: "couple", label: "От молодых" },
  { value: "grooms-parents", label: "От родителей жениха" },
  { value: "brides-parents", label: "От родителей невесты" },
];

export function Rsvp() {
  const reduced = useReducedMotion();
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [invitedBy, setInvitedBy] = useState<InvitedBy | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const canSubmit =
    status !== "submitting" &&
    lastName.trim().length > 0 &&
    firstName.trim().length > 0 &&
    invitedBy !== "";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lastName: lastName.trim(),
          firstName: firstName.trim(),
          middleName: middleName.trim(),
          invitedBy,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Не удалось отправить, попробуйте ещё раз");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setError("Проверьте соединение и попробуйте ещё раз");
      setStatus("error");
    }
  }

  return (
    <Section id="rsvp">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            анкета гостя
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            Подтвердите присутствие
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mt-6 max-w-md">
          <p className="text-[0.95rem] leading-relaxed text-cream-muted">
            Пожалуйста, заполните анкету до <span className="text-cream">1 июля 2026</span>,
            чтобы мы могли всё подготовить.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.3} className="mt-12">
        <div className="relative mx-auto max-w-md">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center rounded-sm border border-gold/30 px-6 py-14 text-center"
              >
                <Heart
                  className="h-10 w-10 text-gold"
                  filled
                  strokeWidth={0}
                />
                <p className="mt-6 font-display text-3xl leading-tight text-cream">
                  Спасибо!
                </p>
                <p className="mt-3 font-script text-2xl text-gold">
                  Ждём вас 8 августа
                </p>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-muted">
                  Мы получили ваш ответ. Если планы изменятся — просто напишите нам.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.3 }}
                onSubmit={onSubmit}
                noValidate
                className="flex flex-col gap-7"
              >
                <Field
                  id="lastName"
                  label="Фамилия"
                  required
                  value={lastName}
                  onChange={setLastName}
                  autoComplete="family-name"
                />
                <Field
                  id="firstName"
                  label="Имя"
                  required
                  value={firstName}
                  onChange={setFirstName}
                  autoComplete="given-name"
                />
                <Field
                  id="middleName"
                  label="Отчество"
                  value={middleName}
                  onChange={setMiddleName}
                  autoComplete="additional-name"
                  hint="необязательно"
                />

                <fieldset className="mt-2">
                  <legend className="mb-3 text-[0.7rem] uppercase tracking-[0.3em] text-gold">
                    Приглашение получено
                  </legend>
                  <div className="flex flex-col gap-2">
                    {OPTIONS.map((opt) => {
                      const checked = invitedBy === opt.value;
                      return (
                        <label
                          key={opt.value}
                          className={`flex cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 transition-colors ${
                            checked
                              ? "border-gold bg-gold/10 text-cream"
                              : "border-gold/20 text-cream-muted hover:border-gold/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="invitedBy"
                            value={opt.value}
                            checked={checked}
                            onChange={() => setInvitedBy(opt.value)}
                            className="sr-only"
                            required
                          />
                          <span
                            aria-hidden="true"
                            className={`relative flex h-4 w-4 flex-none items-center justify-center rounded-full border ${
                              checked ? "border-gold" : "border-gold/40"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full bg-gold transition-opacity ${
                                checked ? "opacity-100" : "opacity-0"
                              }`}
                            />
                          </span>
                          <span className="text-sm">{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-2 flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="group inline-flex items-center gap-3 rounded-full border border-gold bg-gold/90 px-8 py-3 text-sm uppercase tracking-[0.3em] text-bg-deep transition-all enabled:hover:bg-gold disabled:cursor-not-allowed disabled:border-gold/30 disabled:bg-transparent disabled:text-cream-muted"
                  >
                    {status === "submitting"
                      ? "Отправляем…"
                      : "Подтвердить присутствие"}
                  </button>
                  {status === "error" && error && (
                    <p className="text-sm" style={{ color: "#E39A7A" }}>
                      {error}
                    </p>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  required,
  hint,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="flex items-baseline justify-between text-[0.7rem] uppercase tracking-[0.3em] text-gold"
      >
        <span>
          {label}
          {required && <span className="ml-1 text-cream-muted">*</span>}
        </span>
        {hint && (
          <span className="text-[0.65rem] normal-case tracking-normal text-cream-muted/70">
            {hint}
          </span>
        )}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoComplete={autoComplete}
        maxLength={120}
        className="border-b border-gold/30 bg-transparent px-1 py-2 text-lg text-cream placeholder:text-cream-muted/40 outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
