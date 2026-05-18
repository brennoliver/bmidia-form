"use client";

import { useState } from "react";
import { ProgressBar } from "@/components/ProgressBar";
import { FormField, CheckboxGroup, RadioGroup } from "@/components/FormField";

const SECTIONS = [
  "Informações Gerais",
  "Objetivos e Estratégia",
  "Público-Alvo",
  "Produtos e Diferenciais",
  "Presença Digital",
  "Identidade Visual",
  "Investimento",
  "Sazonalidade",
  "Concorrência e Expectativas",
];

type FormData = {
  razaoSocial: string; cnpj: string; endereco: string; formaAtendimento: string[];
  horarios: string; ramoAtividade: string; nomeResponsavel: string;
  emailResponsavel: string; telefoneResponsavel: string;
  objetivos: string[]; outroObjetivo: string; temMeta: string; prazoResultados: string;
  publicoAlvo: string; perfilAtrair: string; perfilEvitar: string;
  atendeConvenio: string; quaisConvenios: string;
  servicosPrioritarios: string; servicosSazonais: string; diferenciais: string;
  temDepoimentos: string; descricaoDepoimentos: string;
  instagram: string; facebook: string; tiktok: string; linkedin: string;
  outrasRedes: string; site: string; googleMeuNegocio: string;
  canaisContato: string[]; whatsappPrincipal: string; responsavelLeads: string;
  temIdentidadeVisual: string; paletaCores: string; tomComunicacao: string[];
  outroTom: string; vocabularioMarca: string; materiaisDisponiveis: string[];
  restricoesEticas: string;
  orcamentoAnuncios: string; equipeInterna: string;
  comoMedeSucesso: string[]; outraMedicao: string;
  altaBaixa: string; eventosImportantes: string; prazoInicio: string;
  concorrentes: string; marcasInspiracao: string; retornoEsperado: string[];
  outroRetorno: string; resultadoExcelente: string; observacoes: string;
};

const EMPTY: FormData = {
  razaoSocial: "", cnpj: "", endereco: "", formaAtendimento: [], horarios: "",
  ramoAtividade: "", nomeResponsavel: "", emailResponsavel: "", telefoneResponsavel: "",
  objetivos: [], outroObjetivo: "", temMeta: "", prazoResultados: "",
  publicoAlvo: "", perfilAtrair: "", perfilEvitar: "", atendeConvenio: "", quaisConvenios: "",
  servicosPrioritarios: "", servicosSazonais: "", diferenciais: "", temDepoimentos: "",
  descricaoDepoimentos: "", instagram: "", facebook: "", tiktok: "", linkedin: "",
  outrasRedes: "", site: "", googleMeuNegocio: "", canaisContato: [],
  whatsappPrincipal: "", responsavelLeads: "", temIdentidadeVisual: "", paletaCores: "",
  tomComunicacao: [], outroTom: "", vocabularioMarca: "", materiaisDisponiveis: [],
  restricoesEticas: "", orcamentoAnuncios: "", equipeInterna: "",
  comoMedeSucesso: [], outraMedicao: "", altaBaixa: "", eventosImportantes: "",
  prazoInicio: "", concorrentes: "", marcasInspiracao: "", retornoEsperado: [],
  outroRetorno: "", resultadoExcelente: "", observacoes: "",
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (field: keyof FormData) => (val: string | string[]) =>
    setForm((f) => ({ ...f, [field]: val }));

  const txt =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const next = () => setStep((s) => Math.min(s + 1, SECTIONS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Erro ao enviar");
      setSubmitted(true);
    } catch {
      setError("Ocorreu um erro ao enviar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-red-600/10 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Briefing enviado!</h1>
        <p className="text-gray-400 max-w-sm">
          Recebemos tudo. Nossa equipe vai entrar em contato em breve para dar início ao seu projeto.
        </p>
        <div className="mt-8 text-xs text-gray-600">Bmídia — Marketing Digital</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar current={step + 1} total={SECTIONS.length} sectionTitle={SECTIONS[step]} />

      <div className="max-w-2xl mx-auto w-full px-6 pt-24 pb-4">
        <div className="flex items-center gap-1 mb-8">
          <span className="text-red-600 font-black text-xl tracking-tight">B</span>
          <span className="text-white font-semibold text-xl tracking-tight">mídia</span>
        </div>
      </div>

      <main className="flex-1 max-w-2xl mx-auto w-full px-6 pb-32">

        {step === 0 && (
          <Section title="Informações Gerais" subtitle="Conte um pouco sobre a sua empresa.">
            <FormField label="Razão Social ou Nome Fantasia" required>
              <input type="text" value={form.razaoSocial} onChange={txt("razaoSocial")} placeholder="Ex: Clínica Aurora" />
            </FormField>
            <FormField label="CNPJ" hint="Deixe em branco se ainda não tiver.">
              <input type="text" value={form.cnpj} onChange={txt("cnpj")} placeholder="00.000.000/0000-00" />
            </FormField>
            <FormField label="Endereço / Região de Atuação" required>
              <input type="text" value={form.endereco} onChange={txt("endereco")} placeholder="Ex: Aracaju/SE, atendimento online para todo o Brasil" />
            </FormField>
            <FormField label="Ramo de Atividade" required>
              <input type="text" value={form.ramoAtividade} onChange={txt("ramoAtividade")} placeholder="Ex: Odontologia estética, Moda, Construção civil..." />
            </FormField>
            <FormField label="Forma de Atendimento">
              <CheckboxGroup options={["Presencial", "Online", "Ambos"]} value={form.formaAtendimento} onChange={set("formaAtendimento")} />
            </FormField>
            <FormField label="Horários de Funcionamento">
              <input type="text" value={form.horarios} onChange={txt("horarios")} placeholder="Ex: Seg a Sex, 8h às 18h" />
            </FormField>
            <FormField label="Seu nome" required>
              <input type="text" value={form.nomeResponsavel} onChange={txt("nomeResponsavel")} placeholder="Nome completo do responsável" />
            </FormField>
            <FormField label="E-mail" required>
              <input type="email" value={form.emailResponsavel} onChange={txt("emailResponsavel")} placeholder="contato@suaempresa.com" />
            </FormField>
            <FormField label="WhatsApp / Telefone" required>
              <input type="tel" value={form.telefoneResponsavel} onChange={txt("telefoneResponsavel")} placeholder="(79) 99999-9999" />
            </FormField>
          </Section>
        )}

        {step === 1 && (
          <Section title="Objetivos e Estratégia" subtitle="O que você quer alcançar com o marketing digital?">
            <FormField label="Principal objetivo (selecione todos que se aplicam)" required>
              <CheckboxGroup
                options={[
                  "Aumentar seguidores e engajamento",
                  "Gerar mais leads e contatos",
                  "Vender mais (direto pelo social)",
                  "Construir autoridade e marca",
                  "Lançar um produto ou serviço novo",
                  "Manter presença ativa nas redes",
                ]}
                value={form.objetivos}
                onChange={set("objetivos")}
              />
            </FormField>
            <FormField label="Outro objetivo não listado acima">
              <input type="text" value={form.outroObjetivo} onChange={txt("outroObjetivo")} placeholder="Descreva aqui..." />
            </FormField>
            <FormField label="Você tem uma meta clara de resultado?" required>
              <RadioGroup
                options={["Sim, tenho meta definida", "Tenho uma ideia, mas não é precisa", "Não, quero ajuda para definir"]}
                value={form.temMeta}
                onChange={set("temMeta")}
              />
            </FormField>
            <FormField label="Prazo esperado para começar a ver resultados">
              <input type="text" value={form.prazoResultados} onChange={txt("prazoResultados")} placeholder="Ex: 3 meses, o mais rápido possível..." />
            </FormField>
          </Section>
        )}

        {step === 2 && (
          <Section title="Público-Alvo e Clientes" subtitle="Quem é a pessoa que você quer alcançar?">
            <FormField label="Descreva seu público-alvo principal" required>
              <textarea value={form.publicoAlvo} onChange={txt("publicoAlvo")} rows={3} placeholder="Ex: Mulheres de 25 a 45 anos, classe B/C, que se preocupam com estética e bem-estar..." />
            </FormField>
            <FormField label="Que tipo de cliente você quer atrair mais?">
              <textarea value={form.perfilAtrair} onChange={txt("perfilAtrair")} rows={2} placeholder="Ex: Clientes que valorizam qualidade e estão dispostos a investir..." />
            </FormField>
            <FormField label="Existe algum perfil de cliente que você prefere não atender?">
              <input type="text" value={form.perfilEvitar} onChange={txt("perfilEvitar")} placeholder="Ex: Clientes que só buscam preço baixo..." />
            </FormField>
            <FormField label="Você atende por convênio ou parceria?">
              <RadioGroup options={["Sim", "Não"]} value={form.atendeConvenio} onChange={set("atendeConvenio")} />
            </FormField>
            {form.atendeConvenio === "Sim" && (
              <FormField label="Quais convênios ou parcerias?">
                <input type="text" value={form.quaisConvenios} onChange={txt("quaisConvenios")} placeholder="Liste os convênios..." />
              </FormField>
            )}
          </Section>
        )}

        {step === 3 && (
          <Section title="Produtos, Serviços e Diferenciais" subtitle="O que você oferece e o que te diferencia?">
            <FormField label="Quais são seus serviços ou produtos prioritários?" required>
              <textarea value={form.servicosPrioritarios} onChange={txt("servicosPrioritarios")} rows={3} placeholder="Liste os principais serviços/produtos que você quer promover..." />
            </FormField>
            <FormField label="Há serviços sazonais, promoções ou lançamentos previstos?">
              <textarea value={form.servicosSazonais} onChange={txt("servicosSazonais")} rows={2} placeholder="Ex: Promoção de aniversário em julho, lançamento em setembro..." />
            </FormField>
            <FormField label="Quais são seus principais diferenciais competitivos?" required>
              <textarea value={form.diferenciais} onChange={txt("diferenciais")} rows={3} placeholder="O que você faz melhor que os concorrentes? O que seu cliente elogia?" />
            </FormField>
            <FormField label="Você tem depoimentos ou cases de clientes?">
              <RadioGroup
                options={["Sim, tenho vários", "Tenho alguns", "Ainda não tenho"]}
                value={form.temDepoimentos}
                onChange={set("temDepoimentos")}
              />
            </FormField>
            {(form.temDepoimentos === "Sim, tenho vários" || form.temDepoimentos === "Tenho alguns") && (
              <FormField label="Descreva ou cole exemplos de depoimentos">
                <textarea value={form.descricaoDepoimentos} onChange={txt("descricaoDepoimentos")} rows={3} placeholder="Cole depoimentos, prints ou descreva casos de sucesso..." />
              </FormField>
            )}
          </Section>
        )}

        {step === 4 && (
          <Section title="Presença Digital e Canais" subtitle="Onde você está online hoje?">
            <FormField label="Instagram" hint="Cole o @ ou o link do perfil">
              <input type="text" value={form.instagram} onChange={txt("instagram")} placeholder="@suaempresa" />
            </FormField>
            <FormField label="Facebook">
              <input type="text" value={form.facebook} onChange={txt("facebook")} placeholder="Link da página ou @" />
            </FormField>
            <FormField label="TikTok">
              <input type="text" value={form.tiktok} onChange={txt("tiktok")} placeholder="@suaempresa" />
            </FormField>
            <FormField label="LinkedIn">
              <input type="text" value={form.linkedin} onChange={txt("linkedin")} placeholder="Link do perfil ou empresa" />
            </FormField>
            <FormField label="Outras redes ou plataformas">
              <input type="text" value={form.outrasRedes} onChange={txt("outrasRedes")} placeholder="YouTube, Pinterest, etc." />
            </FormField>
            <FormField label="Site">
              <input type="url" value={form.site} onChange={txt("site")} placeholder="https://suaempresa.com.br" />
            </FormField>
            <FormField label="Google Meu Negócio">
              <RadioGroup
                options={["Sim, já tenho", "Não tenho — quero criar", "Não sei o que é"]}
                value={form.googleMeuNegocio}
                onChange={set("googleMeuNegocio")}
              />
            </FormField>
            <FormField label="Como os clientes entram em contato com você hoje?">
              <CheckboxGroup
                options={["WhatsApp", "Telefone", "Site / Formulário", "Direct (Instagram)", "E-mail", "Presencialmente"]}
                value={form.canaisContato}
                onChange={set("canaisContato")}
              />
            </FormField>
            {form.canaisContato.includes("WhatsApp") && (
              <FormField label="Número de WhatsApp principal">
                <input type="tel" value={form.whatsappPrincipal} onChange={txt("whatsappPrincipal")} placeholder="(79) 99999-9999" />
              </FormField>
            )}
            <FormField label="Quem responde os leads que chegam pelas redes sociais?">
              <input type="text" value={form.responsavelLeads} onChange={txt("responsavelLeads")} placeholder="Ex: Eu mesmo, recepcionista, equipe comercial..." />
            </FormField>
          </Section>
        )}

        {step === 5 && (
          <Section title="Identidade Visual e Comunicação" subtitle="Como a sua marca se apresenta visualmente?">
            <FormField label="Você já tem identidade visual (logo, cores, fontes)?" required>
              <RadioGroup
                options={["Sim, completa", "Sim, mas incompleta", "Não tenho ainda"]}
                value={form.temIdentidadeVisual}
                onChange={set("temIdentidadeVisual")}
              />
            </FormField>
            <FormField label="Descreva sua paleta de cores ou padrão visual" hint="Ex: azul marinho + dourado + branco, tom orgânico e natural...">
              <input type="text" value={form.paletaCores} onChange={txt("paletaCores")} placeholder="Cores e estilo visual da marca" />
            </FormField>
            <FormField label="Tom de comunicação da marca">
              <CheckboxGroup
                options={[
                  "Profissional e formal", "Próximo e descontraído", "Inspirador e aspiracional",
                  "Divertido e irreverente", "Educativo e informativo", "Luxo e exclusividade",
                ]}
                value={form.tomComunicacao}
                onChange={set("tomComunicacao")}
              />
            </FormField>
            <FormField label="Outro tom não listado acima">
              <input type="text" value={form.outroTom} onChange={txt("outroTom")} placeholder="Descreva..." />
            </FormField>
            <FormField label="Existe algum vocabulário ou expressão que define a marca?">
              <textarea value={form.vocabularioMarca} onChange={txt("vocabularioMarca")} rows={2} placeholder="Ex: 'Cuidado', 'Resultado', 'Transformação'. Evitar: 'barato', 'promoção'..." />
            </FormField>
            <FormField label="Quais materiais visuais você já tem disponíveis?">
              <CheckboxGroup
                options={["Fotos da equipe", "Fotos dos produtos/serviços", "Fotos da estrutura/ambiente", "Fotos com clientes", "Vídeos", "Nenhum ainda"]}
                value={form.materiaisDisponiveis}
                onChange={set("materiaisDisponiveis")}
              />
            </FormField>
            <FormField label="Há restrições éticas, legais ou de compliance na comunicação?">
              <textarea value={form.restricoesEticas} onChange={txt("restricoesEticas")} rows={2} placeholder="Ex: Setor de saúde, não pode usar antes/depois, CTA restrito..." />
            </FormField>
          </Section>
        )}

        {step === 6 && (
          <Section title="Investimento e Planejamento" subtitle="Nos ajude a entender sua realidade para o marketing.">
            <FormField label="Orçamento mensal para anúncios pagos (Meta Ads / Google Ads)">
              <select value={form.orcamentoAnuncios} onChange={txt("orcamentoAnuncios")}>
                <option value="">Selecione uma faixa</option>
                <option value="Ainda não definido">Ainda não definido</option>
                <option value="Até R$ 500/mês">Até R$ 500/mês</option>
                <option value="R$ 500 a R$ 1.500/mês">R$ 500 a R$ 1.500/mês</option>
                <option value="R$ 1.500 a R$ 3.000/mês">R$ 1.500 a R$ 3.000/mês</option>
                <option value="Acima de R$ 3.000/mês">Acima de R$ 3.000/mês</option>
              </select>
            </FormField>
            <FormField label="Você tem equipe interna de marketing?">
              <RadioGroup
                options={["Sim, tenho equipe dedicada", "Parcialmente (alguém cuida de forma paralela)", "Não, tudo vai ficar com a Bmídia"]}
                value={form.equipeInterna}
                onChange={set("equipeInterna")}
              />
            </FormField>
            <FormField label="Como você mede o sucesso do marketing hoje?">
              <CheckboxGroup
                options={["Número de seguidores", "Engajamento (curtidas, comentários)", "Leads e contatos recebidos", "Vendas diretas", "Faturamento", "Não meço ainda"]}
                value={form.comoMedeSucesso}
                onChange={set("comoMedeSucesso")}
              />
            </FormField>
            <FormField label="Outra forma de medir resultado">
              <input type="text" value={form.outraMedicao} onChange={txt("outraMedicao")} placeholder="Descreva..." />
            </FormField>
          </Section>
        )}

        {step === 7 && (
          <Section title="Sazonalidade e Ações" subtitle="Nos conte sobre o calendário do seu negócio.">
            <FormField label="Existem períodos de alta ou baixa demanda no seu negócio?">
              <textarea value={form.altaBaixa} onChange={txt("altaBaixa")} rows={3} placeholder="Ex: Alta em dezembro e janeiro, baixa em junho e julho..." />
            </FormField>
            <FormField label="Há eventos, promoções ou datas especiais nos próximos meses?">
              <textarea value={form.eventosImportantes} onChange={txt("eventosImportantes")} rows={3} placeholder="Ex: Aniversário da empresa em agosto, Black Friday, Dia das Mães..." />
            </FormField>
            <FormField label="Qual o prazo ideal para começar as campanhas?" required>
              <input type="text" value={form.prazoInicio} onChange={txt("prazoInicio")} placeholder="Ex: O mais rápido possível, início do próximo mês..." />
            </FormField>
          </Section>
        )}

        {step === 8 && (
          <Section title="Concorrência e Expectativas" subtitle="Última etapa — quase lá!">
            <FormField label="Quem são seus principais concorrentes?">
              <textarea value={form.concorrentes} onChange={txt("concorrentes")} rows={2} placeholder="Nome, @instagram ou site dos concorrentes que você observa..." />
            </FormField>
            <FormField label="Existe alguma marca que você admira na comunicação?">
              <textarea value={form.marcasInspiracao} onChange={txt("marcasInspiracao")} rows={2} placeholder="Nome ou @instagram das marcas de referência..." />
            </FormField>
            <FormField label="O que você espera como retorno inicial do trabalho?" required>
              <CheckboxGroup
                options={[
                  "Mais seguidores de qualidade",
                  "Mais mensagens e contatos",
                  "Mais visibilidade e reconhecimento local",
                  "Mais vendas diretas",
                  "Conteúdo profissional e consistente",
                  "Melhorar a imagem da marca",
                ]}
                value={form.retornoEsperado}
                onChange={set("retornoEsperado")}
              />
            </FormField>
            <FormField label="Outro retorno esperado">
              <input type="text" value={form.outroRetorno} onChange={txt("outroRetorno")} placeholder="Descreva..." />
            </FormField>
            <FormField label="Para você, como seria um resultado excelente depois de 3 meses?" required>
              <textarea value={form.resultadoExcelente} onChange={txt("resultadoExcelente")} rows={3} placeholder="Seja específico — faturamento, clientes novos, posicionamento, o que for mais importante..." />
            </FormField>
            <FormField label="Observações finais" hint="Algo importante que não foi perguntado e que devemos saber?">
              <textarea value={form.observacoes} onChange={txt("observacoes")} rows={3} placeholder="Fique à vontade para adicionar qualquer contexto extra..." />
            </FormField>
          </Section>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-900/20 border border-red-800 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-[#1e1e1e]">
        <div className="max-w-2xl mx-auto px-6 py-4 flex gap-3">
          {step > 0 && (
            <button
              onClick={back}
              className="flex-1 py-3 px-6 rounded-xl border border-[#2a2a2a] text-gray-400 text-sm font-medium hover:border-gray-500 hover:text-white transition-all"
            >
              Voltar
            </button>
          )}
          {step < SECTIONS.length - 1 ? (
            <button
              onClick={next}
              className="flex-1 py-3 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-all"
            >
              Continuar
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={loading}
              className="flex-1 py-3 px-6 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Enviando...
                </>
              ) : (
                "Enviar Briefing"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
        <p className="text-gray-500 text-sm">{subtitle}</p>
      </div>
      <div className="flex flex-col gap-6">{children}</div>
    </div>
  );
}
