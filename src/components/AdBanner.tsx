"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const ADSENSE_CLIENT = "ca-pub-3366227989052368";

/**
 * Espaço reservado e discreto para anúncios manuais do Google AdSense.
 *
 * Só renderiza quando um `slot` válido é informado, com altura mínima
 * reservada para evitar pulos de layout (CLS) enquanto o anúncio carrega.
 */
export function AdBanner({
  slot,
  format = "horizontal",
  className = "",
}: {
  slot?: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}) {
  const initialized = useRef(false);

  useEffect(() => {
    if (!slot || initialized.current) return;
    initialized.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignora erro caso o script seja bloqueado por extensões do navegador.
    }
  }, [slot]);

  if (!slot) return null;

  return (
    <aside
      aria-label="Publicidade"
      className={className}
      style={{
        width: "100%",
        marginTop: 24,
        marginBottom: 8,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid rgba(255, 255, 255, 0.08)",
        background: "rgba(255, 255, 255, 0.02)",
        minHeight: 96,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <span
        style={{
          fontSize: 10,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          opacity: 0.55,
          marginBottom: 6,
          alignSelf: "flex-start",
        }}
      >
        Publicidade
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", minHeight: 60 }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
