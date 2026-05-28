import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { fadeUp } from "@/lib/animations/variants";

type Section = { title: string; items: string[] };

type ClientCase = {
  sector: string;
  tag: string;
  name: string;
  desc: string;
  sections: Section[];
  result: string;
};

type Platform = {
  brand: string;
  tagline: string;
  desc: string;
  agents: string[];
  signature: string;
};

export const UseCases = () => {
  const cases: ClientCase[] = [
    {
      sector: "Saúde · Oftalmologia",
      tag: "Sistema completo",
      name: "Íris — Clínica Doutor Garotti",
      desc: "Sistema multi-agente conectado a uma landing page e um back-office no-code. O paciente entra pelo site, é atendido por IA, agendado automaticamente — e a equipe da clínica edita fotos, links, endereços e número de WhatsApp pelo painel, sem nunca chamar um dev.",
      sections: [
        {
          title: "Entregas",
          items: [
            "Landing page completa — site da clínica do Dr. Garotti com identidade própria",
            "Back-office no-code — edita imagens, endereços, links e número de WhatsApp pelo painel",
            "Agenda integrada com automação — confirma, lembra e reagenda no automático",
            "Multi-agente WhatsApp — atendimento, retenção, lembretes e rotina do doutor",
          ],
        },
        {
          title: "Agentes do sistema",
          items: [
            "Atendimento inteligente — primeira porta de entrada, qualifica e direciona",
            "Relacionamento (CS) — metodologia de retenção e follow-up pós-consulta",
            "Pessoal do doutor — agenda, prioridades e contexto clínico individual",
            "Lembretes — confirmações, retornos e preparo pré-consulta",
          ],
        },
        {
          title: "Impacto",
          items: [
            "Recepção 24/7 — paciente agenda no domingo às 23h e cai na agenda do doutor",
            "0 contratação extra — o que exigiria 2 atendentes é coberto pela IA",
            "Site editável pela própria equipe — sem chamar dev pra trocar uma foto ou número",
            "Paciente acompanhado do agendamento ao retorno — retenção sobe no automático",
          ],
        },
      ],
      result: "Clínica que opera 24h sem time inflado · Equipe foca no paciente, IA faz o resto",
    },
    {
      sector: "Beleza & Serviços",
      tag: "SaaS sob medida",
      name: "Lari — Barbearia Estação 11",
      desc: "Plataforma completa pra operação da barbearia: agenda própria de 6 barbeiros, atendimento autônomo no WhatsApp, gamificação e financeiro — tudo integrado e configurável pelo dono, sem dev.",
      sections: [
        {
          title: "Entregas",
          items: [
            "Plataforma SaaS sob medida — sistema operacional do negócio",
            "Multi-agente WhatsApp — atendimento, agendamento, club de planos, dúvidas e suporte",
            "Atendente autônoma — +80 clientes/dia no WhatsApp, sem humano",
            "Agenda própria de 6 barbeiros — gerenciada e ajustada automaticamente pela IA",
            "Assinaturas mensais — gerenciamento completo com Mercado Pago como gateway",
            "Ranking + gamificação — engajamento e disputa saudável entre barbeiros",
            "Módulo financeiro — conciliação de vendas, comissões e relatório geral",
            "Painel de configuração — agendas, folgas, almoço, compromissos: tudo sem código",
          ],
        },
        {
          title: "Impacto no negócio",
          items: [
            "Margem cresceu — operação enxuta, custo de atendimento despencou",
            "Sem demissão — atendente humana realocada para decisões estratégicas (marketing, retenção)",
            "Autonomia total — dono ajusta horários, regras e módulos sem precisar de dev",
          ],
        },
      ],
      result: "Margem cresceu sem demitir · Atendente humana virou estrategista",
    },
  ];

  const platforms: Platform[] = [
    {
      brand: "ATOMS",
      tagline: "Inteligência de negócio IA-first",
      desc: "Plataforma onde o gestor não abre dashboard — recebe a leitura. Múltiplos agentes vasculham números, contexto e mercado e entregam o takeaway do dia em uma mensagem.",
      agents: [
        "Leitor de métricas — varre KPIs e detecta anomalia antes de virar problema",
        "Analista de tendência — cruza histórico com sinal externo (mercado, sazonalidade)",
        "Briefing executivo — entrega 3 frases que o dono lê no celular",
        "Forecast — projeção curta com confidence range",
      ],
      signature: "Decisão antes do dashboard abrir",
    },
    {
      brand: "A Comunidade Estética",
      tagline: "Operação de comunidade com IA",
      desc: "Comunidade de profissionais de estética que roda em IA — conteúdo, relacionamento e retenção sem time inflado. Cada agente atua numa camada do ciclo de vida do membro.",
      agents: [
        "Conteúdo — gera posts, scripts e roteiros no tom da comunidade",
        "Lead — qualifica entrada e roteia pelo nível de prontidão",
        "Curadoria — modera, organiza fóruns e destaca o que importa",
        "Retenção — prevê churn e dispara ações antes do membro sumir",
      ],
      signature: "Comunidade que se auto-alimenta",
    },
    {
      brand: "IA Looks",
      tagline: "SaaS de geração de imagem",
      desc: "Plataforma completa pra empresas e creators rodarem geração de imagem com IA em escala. Pipeline próprio de modelos, fine-tuning por marca, fila de jobs, API e billing — o stack de um SaaS de geração visual feito do zero.",
      agents: [
        "Orquestrador — encadeia diffusion + LoRA + refiner + upscaler num único job",
        "Brand engine — fine-tuning por identidade (modelo treinado no estilo da marca)",
        "Workspace multi-tenant — biblioteca de assets, ACL e versionamento por cliente",
        "API & billing — endpoints REST, fila assíncrona, créditos e métricas de uso",
      ],
      signature: "Capacidade técnica de subir SaaS de geração de imagem do zero",
    },
  ];

  return (
    <section id="casos" className="py-40">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="section-label mb-3">Casos reais</div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.05] mb-4 max-w-3xl">
            Sistemas <em className="text-primary not-italic italic">em produção</em>.
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed mb-12">
            Não é portfólio com mockup. São arquiteturas que rodam todo dia, atendendo gente de verdade.
          </p>
        </Reveal>

        {/* Implementações em cliente — Íris + Lari */}
        <StaggerGroup stagger={0.15} className="grid lg:grid-cols-2 gap-px bg-border rounded-sm overflow-hidden glass items-stretch">
          {cases.map((c) => (
            <motion.article
              key={c.name}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="bg-card/60 p-8 lg:p-10 group relative overflow-hidden cursor-default flex flex-col"
            >
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex justify-between items-start mb-6">
                <span className="section-label">{c.sector}</span>
                <span className="text-[10px] uppercase tracking-wider border border-border px-2 py-1 rounded-sm text-muted-foreground">
                  {c.tag}
                </span>
              </div>
              <h3 className="font-serif text-3xl text-foreground mb-3 leading-tight">{c.name}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-6">{c.desc}</p>

              {c.sections.map((s, idx) => (
                <div key={s.title} className={`pt-5 ${idx === 0 ? "border-t" : "mt-4 border-t"} border-border/50 mb-2`}>
                  <div className="section-label mb-3">{s.title}</div>
                  <ul className="space-y-2.5">
                    {s.items.map((a) => {
                      const [name, ...rest] = a.split(" — ");
                      return (
                        <li key={a} className="flex gap-3 text-[13px] leading-relaxed">
                          <span className="text-primary mt-1 shrink-0 text-[10px]">◆</span>
                          <span>
                            <span className="text-foreground/90 font-medium">{name}</span>
                            {rest.length > 0 && (
                              <span className="text-muted-foreground"> — {rest.join(" — ")}</span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              <div className="mt-auto pt-5 text-xs text-primary tracking-wider uppercase border-t border-border/40">
                <span className="inline-block mr-2">→</span>
                {c.result}
              </div>
            </motion.article>
          ))}
        </StaggerGroup>

        {/* Plataformas IA-first */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-baseline justify-between flex-wrap gap-4 mb-3">
              <div className="section-label">Plataformas IA-first</div>
              <span className="text-[11px] text-muted-foreground/60 tracking-widest uppercase">
                Blueprints próprios
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-[1.05] mb-4 max-w-2xl">
              IA não como feature — como <em className="text-primary not-italic italic">arquitetura</em>.
            </h3>
            <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed mb-10">
              Produtos onde o agente não é um chatbot grudado em cima. É o sistema operacional do negócio.
            </p>
          </Reveal>

          <StaggerGroup stagger={0.12} className="grid md:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden glass">
            {platforms.map((p) => (
              <motion.article
                key={p.brand}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="bg-card/60 p-7 lg:p-8 group relative overflow-hidden cursor-default flex flex-col"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-start justify-between mb-5">
                  <div className="font-serif text-2xl text-foreground tracking-tight">{p.brand}</div>
                  <span className="text-[9px] tracking-widest uppercase text-primary/80 border border-primary/30 px-2 py-0.5 rounded-sm">
                    IA-first
                  </span>
                </div>
                <div className="text-[12px] text-primary/90 tracking-wide uppercase mb-3">
                  {p.tagline}
                </div>
                <p className="text-[14px] text-muted-foreground leading-relaxed mb-5">{p.desc}</p>

                <div className="mt-auto pt-4 border-t border-border/50">
                  <div className="section-label mb-3">Camadas de agente</div>
                  <ul className="space-y-2">
                    {p.agents.map((a) => {
                      const [name, ...rest] = a.split(" — ");
                      return (
                        <li key={a} className="flex gap-2.5 text-[12px] leading-relaxed">
                          <span className="text-primary/80 mt-0.5 shrink-0 text-[10px]">◆</span>
                          <span>
                            <span className="text-foreground/85 font-medium">{name}</span>
                            {rest.length > 0 && (
                              <span className="text-muted-foreground/90"> — {rest.join(" — ")}</span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-4 text-[11px] text-primary tracking-widest uppercase">
                    → {p.signature}
                  </div>
                </div>
              </motion.article>
            ))}
          </StaggerGroup>
        </div>

        <Reveal delay={0.2}>
          <p className="text-[13px] text-muted-foreground/70 text-center mt-12 max-w-xl mx-auto leading-relaxed">
            Outros sistemas em operação não podem ser divulgados por confidencialidade.
            <br />
            Se quiser, eu mostro a arquitetura na call.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
