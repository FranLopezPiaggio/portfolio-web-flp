"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, AlertCircle, ArrowRight } from "lucide-react";
import {
  PROJECT_TYPES,
  validateContact,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/modules/contact/validation";
import { ScrollSection } from "@/shared/ui";

const INITIAL_FORM: ContactFormValues = {
  name: "",
  email: "",
  projectType: "Plataforma web / SaaS",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContact(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <ScrollSection id="contacto">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#9A9AA3]">Contacto</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Hablemos de su próximo proyecto
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A1A1AA]">
            Respondemos en menos de 24 horas hábiles con un diagnóstico técnico
            inicial.
          </p>

          <div className="mt-10 space-y-4 border-t border-white/[0.08] pt-8 text-sm">
            <p>
              <a
                href="mailto:hola@flp-dev.dev"
                className="font-mono text-[#F4F4F6] underline decoration-white/25 underline-offset-4 transition-colors hover:text-accent"
              >
                hola@flp-dev.dev
              </a>
            </p>
            <p className="text-[#8E8E98]">Buenos Aires · Madrid · Remoto</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-white/[0.1] bg-[#0B0B0E] p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="py-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.05] text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                    Mensaje recibido
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    Gracias, {submittedData.name}. Le escribiremos a{" "}
                    <span className="font-mono text-white">
                      {submittedData.email}
                    </span>{" "}
                    dentro de las próximas 24 horas hábiles.
                  </p>

                  <div className="mt-8 border-t border-white/[0.08] pt-6">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[42px] rounded-md border border-white/[0.16] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-white/[0.06] cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-7"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Nombre
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }));
                          if (errors.name)
                            setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Martín Álvarez"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 w-full rounded-md border border-white/[0.12] bg-[#070709] px-3.5 py-2.5 text-sm text-white placeholder-[#63636E] transition-colors focus:border-accent focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Correo corporativo
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }));
                          if (errors.email)
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                        }}
                        placeholder="nombre@empresa.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full rounded-md border border-white/[0.12] bg-[#070709] px-3.5 py-2.5 text-sm text-white placeholder-[#63636E] transition-colors focus:border-accent focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#D4D4D8]">
                      Tipo de proyecto
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = form.projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                projectType: type,
                              }))
                            }
                            className={`min-h-[40px] rounded-md border px-3.5 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                              active
                                ? "border-white bg-white text-[#060607]"
                                : "border-white/[0.1] bg-[#070709] text-[#A1A1AA] hover:border-white/[0.22] hover:text-white"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Desafío técnico
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }));
                        if (errors.message)
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                      }}
                      placeholder="Cuéntenos brevemente qué sistema necesita construir o escalar..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full resize-none rounded-md border border-white/[0.12] bg-[#070709] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder-[#63636E] transition-colors focus:border-accent focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span>Agendar reunión</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
