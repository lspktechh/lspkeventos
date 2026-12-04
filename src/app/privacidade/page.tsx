import Link from "next/link";
import { PortalShell } from "@/components/portal/PortalShell";
import estilos from "@/components/portal/portal.module.css";

export const metadata = {
  title: "Política de Privacidade — LSPK Eventos",
  description: "Informações sobre coleta de dados, cookies e exibição de anúncios na plataforma LSPK Eventos.",
};

export default function PrivacidadePage() {
  return (
    <PortalShell aba={null} larga>
      <section className={estilos.secao}>
        <div className={estilos.cabecaSecao}>
          <span className={estilos.rotuloMono}>LGPD e Transparência</span>
          <h1 className={estilos.titulo}>Política de Privacidade</h1>
          <p className={estilos.lead}>
            Como a plataforma LSPK Eventos trata seus dados de inscrição, certificados e cookies.
          </p>
        </div>

        <div
          className={estilos.cartaoModerno}
          style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 14, lineHeight: 1.65 }}
        >
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>1. Dados coletados</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              Coletamos apenas os dados fornecidos diretamente por você no momento da inscrição em
              eventos (como nome completo, e-mail, documento e telefone), utilizados exclusivamente
              para credenciamento, registro de presença e emissão de comprovantes e certificados.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>2. Cookies e publicidade</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              Este site utiliza o serviço Google AdSense para exibir anúncios de forma discreta e
              ajudar a manter a plataforma gratuita. O Google e seus parceiros podem usar cookies
              para exibir anúncios com base nas suas visitas anteriores a este ou a outros sites.
              Você pode desativar a publicidade personalizada nas{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "underline" }}
              >
                Configurações de anúncios do Google
              </a>
              .
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>3. Seus direitos</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              Em conformidade com a Lei Geral de Proteção de Dados (LGPD), você pode solicitar a
              consulta, correção ou exclusão dos seus dados pessoais a qualquer momento entrando em
              contato com a organização do evento ou com a equipe da LSPK Technology.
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
