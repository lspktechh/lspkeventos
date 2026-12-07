import Link from "next/link";
import { PortalShell } from "@/components/portal/PortalShell";
import estilos from "@/components/portal/portal.module.css";

export const metadata = {
  title: "Termos de Uso — LSPK Eventos",
  description:
    "Condições gerais de uso da plataforma LSPK Eventos para inscrições, credenciamento e emissão de certificados.",
};

export default function TermosPage() {
  return (
    <PortalShell aba={null} larga>
      <section className={estilos.secao}>
        <div className={estilos.cabecaSecao}>
          <span className={estilos.rotuloMono}>Condições Gerais</span>
          <h1 className={estilos.titulo}>Termos de Uso</h1>
          <p className={estilos.lead}>
            Regras de utilização da plataforma LSPK Eventos para participantes e organizadores.
          </p>
        </div>

        <div
          className={estilos.cartaoModerno}
          style={{ display: "flex", flexDirection: "column", gap: 18, fontSize: 14, lineHeight: 1.7 }}
        >
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>1. Aceitação dos termos</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              Ao acessar e utilizar o portal LSPK Eventos (lspkeventos.com.br), você concorda com
              estes Termos de Uso e com a nossa{" "}
              <Link href="/privacidade" style={{ textDecoration: "underline" }}>
                Política de Privacidade
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>
              2. Veracidade das informações
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              O participante é responsável pela exatidão dos dados fornecidos no momento da
              inscrição, especialmente nome completo e endereço de e-mail, que são utilizados para
              a emissão do QR Code de credenciamento e do certificado digital.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>
              3. Emissão e validação de certificados
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              A liberação de certificados está condicionada ao registro de presença (check-in) e às
              regras definidas pela organização de cada evento, incluindo eventuais prazos de
              encerramento de emissão. Todo certificado emitido possui código único verificável
              publicamente na plataforma.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>
              4. Uso adequado da plataforma
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              É proibido utilizar o site para envio de informações falsas, tentativas de acesso não
              autorizado, automação abusiva ou qualquer atividade que comprometa a disponibilidade
              do serviço para outros participantes.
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
