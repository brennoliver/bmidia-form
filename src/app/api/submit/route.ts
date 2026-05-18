import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { Resend } from "resend";

const NOTIFY_EMAIL = "eu@brennooliver.com.br";
const NOTION_CRM_DB = "be9cbc22-7dac-83b3-a0e7-0724092bea94";

async function createNotionEntry(data: Record<string, unknown>) {
  const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : "");

  const nome = str(data.razaoSocial) || "Novo cliente";
  const site = str(data.site);
  const orcamento = str(data.orcamentoAnuncios);

  // Mapeia orçamento do formulário para opção do CRM
  const orcamentoMap: Record<string, string> = {
    "R$ 500 a R$ 1.500/mês": "Até R$1.00000",
    "R$ 1.500 a R$ 3.000/mês": "Entre R$ 1.000 e R$ 3.000",
    "Acima de R$ 3.000/mês": "Entre R$ 1.000 e R$ 3.000",
  };

  const properties: Record<string, unknown> = {
    Negócio: { title: [{ text: { content: nome } }] },
    Etapa: { status: { name: "Briefing" } },
    Origem: { select: { name: "Site" } },
  };

  if (site) properties.Site = { url: site.startsWith("http") ? site : `https://${site}` };
  if (orcamentoMap[orcamento]) properties["Orçamento"] = { select: { name: orcamentoMap[orcamento] } };

  // Corpo da página com o briefing completo
  const content = [
    { object: "block", type: "heading_2", heading_2: { rich_text: [{ text: { content: "Dados do briefing" } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Ramo: ${str(data.ramoAtividade)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Responsável: ${str(data.nomeResponsavel)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `E-mail: ${str(data.emailResponsavel)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `WhatsApp: ${str(data.telefoneResponsavel)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Instagram: ${str(data.instagram)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Endereço: ${str(data.endereco)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Prazo início: ${str(data.prazoInicio)}` } }] } },
    { object: "block", type: "divider", divider: {} },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Resultado excelente: ${str(data.resultadoExcelente)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Diferenciais: ${str(data.diferenciais)}` } }] } },
    { object: "block", type: "paragraph", paragraph: { rich_text: [{ text: { content: `Público-alvo: ${str(data.publicoAlvo)}` } }] } },
  ];

  await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({
      parent: { database_id: NOTION_CRM_DB },
      properties,
      children: content,
    }),
  });
}

function formatIntakeMd(data: Record<string, unknown>): string {
  const arr = (v: unknown) =>
    Array.isArray(v) && v.length > 0 ? (v as string[]).join(", ") : "Não informado";
  const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : "Não informado");

  return `# Briefing do Cliente — ${str(data.razaoSocial)}

Recebido via formulário Bmídia em ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}

---

## Dados do Cliente

- **Razão Social / Nome Fantasia:** ${str(data.razaoSocial)}
- **CNPJ:** ${str(data.cnpj)}
- **Endereço / Região:** ${str(data.endereco)}
- **Ramo de Atividade:** ${str(data.ramoAtividade)}
- **Forma de Atendimento:** ${arr(data.formaAtendimento)}
- **Horários de Funcionamento:** ${str(data.horarios)}

## Responsável / Decisor

- **Nome:** ${str(data.nomeResponsavel)}
- **E-mail:** ${str(data.emailResponsavel)}
- **Telefone / WhatsApp:** ${str(data.telefoneResponsavel)}

## Objetivos e Estratégia

- **Objetivos principais:** ${arr(data.objetivos)}
- **Outro objetivo:** ${str(data.outroObjetivo)}
- **Tem meta definida:** ${str(data.temMeta)}
- **Prazo esperado para resultados:** ${str(data.prazoResultados)}

## Público-Alvo

- **Público-alvo principal:** ${str(data.publicoAlvo)}
- **Perfil que quer atrair:** ${str(data.perfilAtrair)}
- **Perfil que prefere evitar:** ${str(data.perfilEvitar)}
- **Atende por convênio/parceria:** ${str(data.atendeConvenio)}
- **Quais convênios:** ${str(data.quaisConvenios)}

## Produtos, Serviços e Diferenciais

- **Serviços prioritários:** ${str(data.servicosPrioritarios)}
- **Serviços sazonais / promoções previstas:** ${str(data.servicosSazonais)}
- **Diferenciais competitivos:** ${str(data.diferenciais)}
- **Tem depoimentos / cases:** ${str(data.temDepoimentos)}
- **Descrição de depoimentos:** ${str(data.descricaoDepoimentos)}

## Presença Digital

- **Instagram:** ${str(data.instagram)}
- **Facebook:** ${str(data.facebook)}
- **TikTok:** ${str(data.tiktok)}
- **LinkedIn:** ${str(data.linkedin)}
- **Outras redes:** ${str(data.outrasRedes)}
- **Site:** ${str(data.site)}
- **Google Meu Negócio:** ${str(data.googleMeuNegocio)}
- **Canais de contato atuais:** ${arr(data.canaisContato)}
- **WhatsApp principal:** ${str(data.whatsappPrincipal)}
- **Responsável pelos leads:** ${str(data.responsavelLeads)}

## Identidade Visual e Comunicação

- **Tem identidade visual:** ${str(data.temIdentidadeVisual)}
- **Paleta de cores / padrão visual:** ${str(data.paletaCores)}
- **Tom de comunicação:** ${arr(data.tomComunicacao)}
- **Outro tom:** ${str(data.outroTom)}
- **Vocabulário da marca:** ${str(data.vocabularioMarca)}
- **Materiais disponíveis:** ${arr(data.materiaisDisponiveis)}
- **Restrições éticas / legais:** ${str(data.restricoesEticas)}

## Investimento e Planejamento

- **Orçamento para anúncios pagos:** ${str(data.orcamentoAnuncios)}
- **Equipe interna de marketing:** ${str(data.equipeInterna)}
- **Como mede sucesso:** ${arr(data.comoMedeSucesso)}
- **Outra forma de medir resultado:** ${str(data.outraMedicao)}

## Sazonalidade e Ações

- **Períodos de alta/baixa demanda:** ${str(data.altaBaixa)}
- **Eventos e datas importantes:** ${str(data.eventosImportantes)}
- **Prazo desejado para início:** ${str(data.prazoInicio)}

## Concorrência e Expectativas

- **Concorrentes diretos:** ${str(data.concorrentes)}
- **Marcas de inspiração:** ${str(data.marcasInspiracao)}
- **Retorno esperado inicial:** ${arr(data.retornoEsperado)}
- **Outro retorno esperado:** ${str(data.outroRetorno)}
- **Como seria um resultado excelente em 3 meses:** ${str(data.resultadoExcelente)}

## Observações Finais

${str(data.observacoes)}

---

## Status do Briefing

- **Status do contrato:** Não gerado
- **Próxima ação:** Normalização pelo squad bmidia-client-onboarding
- **Data de entrada:** ${new Date().toLocaleDateString("pt-BR")}
`;
}

function formatEmailHtml(data: Record<string, unknown>, md: string): string {
  const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : "—");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 24px;">

    <div style="margin-bottom:32px;">
      <span style="color:#e5000f;font-weight:900;font-size:20px;">B</span>
      <span style="color:#f5f5f5;font-weight:600;font-size:20px;">mídia</span>
    </div>

    <div style="background:#141414;border:1px solid #2a2a2a;border-radius:12px;padding:24px;margin-bottom:24px;">
      <p style="color:#6b7280;font-size:12px;margin:0 0 8px;">Novo briefing recebido</p>
      <h1 style="color:#f5f5f5;font-size:22px;margin:0 0 4px;">${str(data.razaoSocial)}</h1>
      <p style="color:#9ca3af;font-size:14px;margin:0;">${str(data.ramoAtividade)} · ${str(data.endereco)}</p>
    </div>

    <div style="background:#141414;border:1px solid #2a2a2a;border-radius:12px;padding:24px;margin-bottom:24px;">
      <h2 style="color:#e5000f;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin:0 0 16px;">Responsável</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="color:#6b7280;font-size:13px;padding:4px 0;width:40%;">Nome</td><td style="color:#f5f5f5;font-size:13px;padding:4px 0;">${str(data.nomeResponsavel)}</td></tr>
        <tr><td style="color:#6b7280;font-size:13px;padding:4px 0;">E-mail</td><td style="color:#f5f5f5;font-size:13px;padding:4px 0;">${str(data.emailResponsavel)}</td></tr>
        <tr><td style="color:#6b7280;font-size:13px;padding:4px 0;">WhatsApp</td><td style="color:#f5f5f5;font-size:13px;padding:4px 0;">${str(data.telefoneResponsavel)}</td></tr>
        <tr><td style="color:#6b7280;font-size:13px;padding:4px 0;">Instagram</td><td style="color:#f5f5f5;font-size:13px;padding:4px 0;">${str(data.instagram)}</td></tr>
        <tr><td style="color:#6b7280;font-size:13px;padding:4px 0;">Prazo início</td><td style="color:#f5f5f5;font-size:13px;padding:4px 0;">${str(data.prazoInicio)}</td></tr>
      </table>
    </div>

    <div style="background:#141414;border:1px solid #2a2a2a;border-radius:12px;padding:24px;margin-bottom:24px;">
      <h2 style="color:#e5000f;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin:0 0 16px;">Briefing completo</h2>
      <pre style="color:#d1d5db;font-size:12px;line-height:1.7;white-space:pre-wrap;margin:0;font-family:monospace;">${md}</pre>
    </div>

    <p style="color:#374151;font-size:12px;text-align:center;margin:0;">
      Bmídia · ${new Date().toLocaleDateString("pt-BR")}
    </p>
  </div>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const md = formatIntakeMd(data);

    // Salva localmente no output do squad (dev local)
    const squadOutputDir = join(
      process.cwd(),
      "..",
      "_opensquad",
      "squads",
      "bmidia-client-onboarding",
      "output",
      "intake"
    );

    try {
      await mkdir(squadOutputDir, { recursive: true });
      const filename = `client-intake-${Date.now()}.md`;
      await writeFile(join(squadOutputDir, filename), md, "utf-8");
    } catch {
      // Filesystem read-only em produção — segue para o e-mail
    }

    // Cria entrada no Notion CRM
    if (process.env.NOTION_TOKEN) {
      await createNotionEntry(data).catch((e) => console.error("Notion error:", e));
    }

    // Envia e-mail com o briefing completo
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Bmídia Form <onboarding@resend.dev>",
      to: NOTIFY_EMAIL,
      subject: `📋 Novo briefing — ${data.razaoSocial || "Cliente"}`,
      html: formatEmailHtml(data, md),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erro ao processar briefing:", err);
    return NextResponse.json({ ok: false, error: "Erro interno" }, { status: 500 });
  }
}
