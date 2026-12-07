import Link from "next/link";
import { PortalShell } from "@/components/portal/PortalShell";
import estilos from "@/components/portal/portal.module.css";

export const metadata = {
  title: "Contato — LSPK Eventos",
  description:
    "Canais de atendimento e suporte da plataforma LSPK Eventos para participantes e organizadores.",
};

export default function ContatoPage() {
  return (
    <PortalShell aba={null} larga>
      <section className={estilos.secao}>
        <div className={estilos.cabecaSecao}>
          <span className={estilos.rotuloMono}>Atendimento</span>
          <h1 className={estilos.titulo}>Contato e Suporte</h1>
          <p className={estilos.lead}>
            Precisa de ajuda com sua inscrição, credenciamento ou emissão de certificado? Veja como
            falar com a nossa equipe.
          </p>
        </div>

        <div
          className={estilos.cartaoModerno}
          style={{ display: "flex", flexDirection: "column", gap: 20, fontSize: 14, lineHeight: 1.7 }}
        >
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>
              Dúvidas sobre inscrições e certificados
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              Antes de entrar em contato, verifique se você está utilizando o mesmo endereço de
              e-mail informado no momento da inscrição. Caso tenha participado do evento e seu
              certificado ainda não esteja disponível, aguarde o encerramento oficial do evento ou
              a confirmação da lista de presença pela organização.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>
              Canais oficiais da LSPK Technology
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, opacity: 0.85 }}>
              <li>
                <strong>Instagram:</strong>{" "}
                <a
                  href="https://www.instagram.com/lspktech"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  @lspktech
                </a>
              </li>
              <li>
                <strong>Validação de certificados:</strong>{" "}
                <Link href="/certificados" style={{ textDecoration: "underline" }}>
                  lspkeventos.com.br/certificados
                </Link>
              </li>
              <li>
                <strong>Localização:</strong> Londrina — Paraná, Brasil
              </li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>
              Para organizadores de eventos
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              Se você organiza congressos, semanas acadêmicas, workshops ou palestras e deseja
              utilizar a plataforma LSPK Eventos para gerenciar inscrições, check-in por QR Code e
              emissão de certificados, envie uma mensagem pelo nosso Instagram oficial.
            </p>
          </div>

          <div style={{ paddingTop: 8 }}>
            <Link href="/" className={estilos.acao}>
              ← Voltar para o início
            </Link>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}
