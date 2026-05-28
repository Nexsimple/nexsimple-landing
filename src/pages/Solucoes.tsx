import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, MessageSquare, Phone, Database, ArrowRight } from "lucide-react";
import aiChatIcon from "@/assets/icon-ai-chat.png";
import voiceAiIcon from "@/assets/icon-voice-ai.png";
import erpIcon from "@/assets/icon-erp-integration.png";
import automationIcon from "@/assets/icon-automation.png";
import { ContactForm } from "@/components/ContactForm";

const Solucoes = () => {
  const solutions = [
    {
      icon: MessageSquare,
      image: aiChatIcon,
      title: "IA Conversacional - Chat",
      tagline: "Chatbots Inteligentes que Nunca Dormem",
      description: "Agentes de chat avançados que entendem contexto, qualificam leads e convertem visitantes em clientes 24 horas por dia, 7 dias por semana, em todos os canais digitais.",
      mainFeatures: [
        "WhatsApp Business API com mensagens template aprovadas",
        "Integração nativa com Facebook, Instagram DM e Telegram",
        "Widget de chat customizável para site com branding da sua empresa",
        "Base de conhecimento inteligente com RAG (Retrieval Augmented Generation)",
        "Qualificação automática com scoring de leads baseado em IA",
        "Agendamentos inteligentes com integração a Google Calendar e CRMs",
        "Handoff suave para humanos quando necessário",
        "Multi-idioma com tradução automática em tempo real",
      ],
      benefits: [
        "Resposta instantânea a 100% dos leads, mesmo fora do horário comercial",
        "Redução de 80% no tempo de qualificação de leads",
        "Conversão 45% maior em média comparado a formulários tradicionais",
        "Custo por lead reduzido em até 70%",
        "Insights detalhados sobre intenções e objeções dos prospects",
      ],
      useCases: [
        "E-commerce: Recomendação de produtos, processar pedidos, recuperar carrinhos",
        "Imobiliárias: Qualificar compradores, agendar visitas, enviar tours virtuais",
        "Serviços: Captar leads, enviar propostas, fazer follow-up até fechamento",
        "Clínicas: Agendar consultas, responder FAQ médicas, confirmar presença",
      ],
    },
    {
      icon: Phone,
      image: voiceAiIcon,
      title: "IA Conversacional - Voz",
      tagline: "Agentes de Voz que Escalam Suas Vendas",
      description: "Ligações telefônicas automatizadas com IA que soam 100% humanas. Qualificam leads, confirmam agendamentos, fazem follow-ups e até pré-vendem serviços por telefone.",
      mainFeatures: [
        "Voz neural ultra-realista com prosódia e emoções naturais",
        "Conversas bidirecionais com compreensão de contexto",
        "Integração com discadores automáticos e sistemas telefônicos",
        "Transcrição e análise de chamadas em tempo real",
        "Detecção de intenção e sentimento do cliente",
        "Agendamento direto em calendários durante a ligação",
        "Fallback para operador humano quando necessário",
        "Gravação e relatórios detalhados de cada interação",
      ],
      benefits: [
        "Custo 80% menor que call center humano",
        "Capacidade infinita de ligações simultâneas",
        "Taxa de no-show reduzida em até 70% com confirmações",
        "Follow-up consistente e sem esquecimentos",
        "Conversões telefônicas aumentadas em 35%+",
      ],
      useCases: [
        "Confirmação de consultas/agendamentos em clínicas e salões",
        "Follow-up de propostas enviadas para acelerar fechamento",
        "Pesquisas de satisfação (NPS) pós-atendimento",
        "Cobrança amigável de faturas em atraso",
        "Pré-venda e qualificação de leads frios antes de passar para vendedor",
      ],
    },
    {
      icon: Database,
      image: erpIcon,
      title: "Módulo ERP Complementar",
      tagline: "Gestão Inteligente Integrada com IA",
      description: "Sistema de gestão empresarial que se conecta perfeitamente aos agentes de IA, centralizando dados de conversas, vendas, atendimento e operações em um único painel.",
      mainFeatures: [
        "CRM completo com histórico de conversas de todos os canais",
        "Gestão financeira: contas a pagar/receber, fluxo de caixa, cobranças",
        "Controle de estoque integrado com chatbot de vendas",
        "Automação de workflows entre departamentos",
        "Relatórios e dashboards com insights de IA",
        "API aberta para integrações customizadas",
        "Gestão de equipes e permissões granulares",
        "Backups automáticos e segurança enterprise",
      ],
      benefits: [
        "Visão 360° de cada cliente e suas interações com IA",
        "Redução de 60% em retrabalho e erros manuais",
        "Decisões mais rápidas com dados em tempo real",
        "Escalabilidade sem aumentar complexidade operacional",
        "ROI mensurável de cada canal e campanha",
      ],
      useCases: [
        "Integrar vendas via WhatsApp diretamente no financeiro",
        "Automatizar cobranças com agente de voz quando fatura vence",
        "Disparar campanhas de reativação para clientes inativos",
        "Gerar relatórios de conversão por canal e ajustar estratégias",
      ],
      integration: "O ERP se integra nativamente com as soluções de IA Conversacional, permitindo que agentes acessem dados em tempo real, atualizem cadastros e disparem ações automaticamente baseadas em regras de negócio.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl animate-glow-pulse" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Nossas{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Soluções em Detalhes
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Conheça cada módulo, recursos, benefícios e casos de uso reais
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Details */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-24">
            {solutions.map((solution, index) => (
              <div key={index} id={solution.title.toLowerCase().replace(/\s+/g, '-')}>
                <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-border animate-fade-in">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
                    <div className="w-24 h-24 flex-shrink-0">
                      {solution.image ? (
                        <img src={solution.image} alt={solution.title} className="w-full h-full object-contain" />
                      ) : (
                        <div className="w-full h-full rounded-2xl bg-gradient-primary flex items-center justify-center">
                          <solution.icon className="w-12 h-12 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">{solution.title}</h2>
                      <p className="text-xl text-accent mb-4">{solution.tagline}</p>
                      <p className="text-lg text-muted-foreground leading-relaxed">{solution.description}</p>
                    </div>
                  </div>

                  {/* Main Features */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">Principais Recursos</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {solution.mainFeatures.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-8 p-6 bg-accent/5 rounded-xl border border-accent/20">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">Benefícios Mensuráveis</h3>
                    <div className="space-y-3">
                      {solution.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-foreground font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Use Cases */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">Casos de Uso Práticos</h3>
                    <div className="space-y-3">
                      {solution.useCases.map((useCase, idx) => (
                        <div key={idx} className="p-4 bg-muted/30 rounded-lg">
                          <p className="text-muted-foreground">{useCase}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Integration note for ERP */}
                  {solution.integration && (
                    <div className="p-6 bg-primary/10 rounded-xl border border-primary/20">
                      <h3 className="text-xl font-bold mb-2 text-foreground flex items-center gap-2">
                        <Database className="w-5 h-5" />
                        Integração com IA
                      </h3>
                      <p className="text-muted-foreground">{solution.integration}</p>
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />
      
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Solucoes;
