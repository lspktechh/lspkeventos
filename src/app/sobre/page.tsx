import Link from "next/link";
import { PortalShell } from "@/components/portal/PortalShell";
import estilos from "@/components/portal/portal.module.css";

export const metadata = {
  title: "Sobre — LSPK Eventos",
  description:
    "Conheça a plataforma LSPK Eventos, desenvolvida pela LSPK Technology para gestão de inscrições, credenciamento por QR Code e certificação digital.",
};

export default function SobrePage() {
  return (
    <PortalShell aba={null} larga>
      <section className={estilos.secao}>
        <div className={estilos.cabecaSecao}>
          <span className={estilos.rotuloMono}>Institucional</span>
          <h1 className={estilos.titulo}>Sobre a LSPK Eventos</h1>
          <p className={estilos.lead}>
            Plataforma gratuita de gestão de eventos acadêmicos, congressos, palestras e workshops
            desenvolvida pela LSPK Technology em Londrina/PR.
          </p>
        </div>

        <div
          className={estilos.cartaoModerno}
          style={{ display: "flex", flexDirection: "column", gap: 20, fontSize: 14, lineHeight: 1.7 }}
        >
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>Nossa missão</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              A LSPK Eventos nasceu com o objetivo de simplificar toda a jornada de participantes e
              organizadores em eventos universitários, científicos e tecnológicos. Eliminamos filas
              no credenciamento e burocracias na entrega de certificados, centralizando tudo em um
              único portal rápido e acessível pelo celular.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>
              O que a plataforma oferece
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, opacity: 0.85 }}>
              <li>
                <strong>Inscrições online simplificadas:</strong> formulários rápidos com confirmação
                imediata e emissão automática do QR Code de acesso.
              </li>
              <li>
                <strong>Credenciamento ágil por QR Code:</strong> leitura instantânea na portaria do
                evento, registrando presença em tempo real.
              </li>
              <li>
                <strong>Comprovante de presença e certificado digital:</strong> geração em PDF com
                código único de autenticidade, verificável publicamente na página de validação.
              </li>
              <li>
                <strong>Submissão e acompanhamento de trabalhos:</strong> área dedicada para
                congressos e eventos acadêmicos com envio e revisão de artigos e resumos.
              </li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>
              Desenvolvimento e apoio
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              O projeto é mantido pela <strong>LSPK Technology</strong>, com apoio de parceiros do
              ecossistema de inovação e educação como o Ecohub e a Universidade Positivo — Campus
              Londrina.
            </p>
          </div>

          <div style={{ paddingTop: 8, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href="/" className={estilos.acao}>
              ← Voltar para o início
            </Link>
            <Link href="/realizados" className={estilos.acao}>
              Ver eventos realizados →
            </Link>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}
