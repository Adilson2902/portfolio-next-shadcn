"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { Button } from "aura-ui-components";
import {
  contactIntents,
  profile,
  type ContactIntentId,
} from "@/lib/portfolio";

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return ok;
}

export default function Contact() {
  const [selectedIntentId, setSelectedIntentId] = useState<ContactIntentId>(
    contactIntents[0].id,
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activeIntent =
    contactIntents.find((intent) => intent.id === selectedIntentId) ??
    contactIntents[0];

  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(activeIntent.whatsappText)}`;
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(activeIntent.emailSubject)}`;
  const professionalEmailHref = `mailto:${profile.professionalEmail}?subject=${encodeURIComponent(activeIntent.emailSubject)}`;

  async function handleCopyEmail() {
    const ok = await copyTextToClipboard(profile.email);
    setCopiedEmail(ok);
    if (ok) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopiedEmail(false);
        timerRef.current = null;
      }, 2400);
    }
  }

  return (
    <section
      id="contact"
      className="section-shell section-space"
      aria-labelledby="contact-title"
    >
      <Spotlight className="contact-panel" size={480} intensity={0.1}>
        <p className="eyebrow">Contato &amp; Recrutamento</p>
        <h2 id="contact-title">
          Vamos conversar sobre
          <br />
          vagas, times ou produtos.
        </h2>
        <p>
          {profile.availability}. Selecione o assunto abaixo para já abrir o
          e-mail ou WhatsApp com o contexto preenchido.
        </p>

        <div
          className="contact-intent-chips"
          role="group"
          aria-label="Assunto rápido para contato"
        >
          {contactIntents.map((intent) => {
            const isSelected = intent.id === activeIntent.id;
            return (
              <button
                key={intent.id}
                type="button"
                aria-pressed={isSelected}
                data-selected={isSelected ? "true" : "false"}
                className={`contact-intent-chip ${isSelected ? "is-selected active" : ""}`}
                onClick={() => setSelectedIntentId(intent.id)}
              >
                {isSelected && <Check size={14} aria-hidden="true" />}
                <span>{intent.label}</span>
              </button>
            );
          })}
        </div>

        <div className="actions">
          <Button asChild size="lg" variant="gradient">
            <Link href="/curriculo">
              <FileText aria-hidden="true" /> Ver Currículo / CV
            </Link>
          </Button>
          <Button asChild size="lg">
            <a href={emailHref}>
              <Mail aria-hidden="true" /> Enviar e-mail
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" /> WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Button>
        </div>

        <div className="hero-links">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-live="polite"
          >
            {copiedEmail ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span>
              {copiedEmail ? "E-mail copiado!" : `Copiar e-mail (${profile.email})`}
            </span>
          </button>
          <a href={professionalEmailHref}>
            <Mail size={14} aria-hidden="true" /> {profile.professionalEmail}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <Code2 size={14} aria-hidden="true" /> GitHub{" "}
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </Spotlight>
    </section>
  );
}
