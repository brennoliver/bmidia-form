import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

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

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const md = formatIntakeMd(data);

    // Salva localmente no output do squad (quando rodando em dev local)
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
      // Em produção (Vercel) o filesystem é read-only — salva só o log
      console.log("Briefing recebido (produção):", data.razaoSocial);
    }

    // Log completo para debug
    console.log("=== NOVO BRIEFING ===");
    console.log(md);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erro ao processar briefing:", err);
    return NextResponse.json({ ok: false, error: "Erro interno" }, { status: 500 });
  }
}
