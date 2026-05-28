import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { ScrollTrigger } from "@/lib/animations/gsap";
import { 
  Video, 
  Target, 
  MessageSquareCode, 
  DollarSign, 
  Cpu, 
  ArrowDown 
} from "lucide-react";

interface AgentStepProps {
  number: string;
  title: string;
  icon: any;
  role: string;
  description: string;
  tech: string[];
  output: string;
  index: number;
}

const AgentStep = ({ number, title, icon: Icon, role, description, tech, output, index }: AgentStepProps) => {
  const isEven = index % 2 === 0;

  return (
    <div className="agent-step-item relative grid md:grid-cols-12 gap-8 items-center py-16 opacity-30 transition-opacity duration-500">
      {/* Central line connector connector line anchor */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary/10 -translate-x-1/2 z-0 hidden sm:block" />

      {/* Left Column - Card Content */}
      <div className={`md:col-span-5 ${isEven ? "md:order-1" : "md:order-3 md:text-right"}`}>
        <motion.div
          whileHover={{ y: -5, borderColor: "rgba(212, 175, 55, 0.4)" }}
          className="relative bg-card/45 border border-primary/15 backdrop-blur-md p-6 rounded-sm hover:shadow-[0_0_30px_rgba(212,175,55,0.08)] transition-all duration-300"
        >
          <div className="absolute top-3 right-3 text-primary/30 font-serif text-lg font-bold">
            {number}
          </div>
          <span className="text-[10px] uppercase tracking-widest text-primary/80 font-semibold mb-2 block">
            {role}
          </span>
          <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
          <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">
            {description}
          </p>
          <div className={`flex flex-wrap gap-1.5 ${!isEven && "md:justify-end"}`}>
            {tech.map((t) => (
              <span key={t} className="text-[9px] px-2 py-0.5 bg-background/80 border border-primary/10 text-muted-foreground/90 rounded-sm">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Middle Column - Floating Icon Anchor */}
      <div className="md:col-span-2 md:order-2 flex justify-start sm:justify-center z-10">
        <div className="agent-icon-wrap w-12 h-12 rounded-full border border-primary/30 bg-background flex items-center justify-center text-primary shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-500">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Right Column - Logs / Live Terminal Output */}
      <div className={`md:col-span-5 ${isEven ? "md:order-3" : "md:order-1"}`}>
        <div className="bg-black/60 border border-primary/10 rounded-sm p-4 font-mono text-[10px] text-muted-foreground/80 leading-relaxed shadow-inner overflow-hidden max-h-[120px] select-none">
          <div className="flex items-center gap-1.5 border-b border-primary/10 pb-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
            <span className="text-[8px] text-muted-foreground/50 ml-1.5 tracking-wider uppercase">Terminal Output</span>
          </div>
          <div className="text-primary/70 font-semibold mb-1">&gt; executando: {role.toLowerCase()}</div>
          <div className="text-white/60 mb-1">{output}</div>
          <div className="text-emerald-500/80">&gt; status: AGENTE_CONCLUIDO</div>
        </div>
      </div>
    </div>
  );
};

export const VerticalArchitecture = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: "01",
      title: "Agente Audiovisual",
      role: "Motion & Criação de Conteúdo",
      icon: Video,
      description: "Transcreve briefings, renderiza vídeos curtos em lotes e automatiza a geração de ativos visuais em massa para marketing e produtos.",
      tech: ["Postar vídeos", "Editar cortes automáticos", "Transcrever áudios", "Gerar criativos"],
      output: "ffmpeg -i input.mp4 -filter:v \"scale=1080:1920\" -c:a copy export_output.mp4 ... 100% OK",
    },
    {
      number: "02",
      title: "Agente Gestor de Tráfego",
      role: "Distribuição & Otimização de Lances",
      icon: Target,
      description: "Monitora o ROI de campanhas de anúncios em tempo real, ajusta bids automaticamente e aloca verba entre Meta Ads e Google Ads.",
      tech: ["Postar campanhas", "Gerir verbas", "Testar anúncios", "Realocar metas"],
      output: "GET /v18.0/act_102030/insights?fields=clicks,spend,cpc,ctr ... CPA ajustado de R$ 14.50 -> R$ 11.20",
    },
    {
      number: "03",
      title: "Agente de Atendimento",
      role: "Triagem Conversacional & Vendas",
      icon: MessageSquareCode,
      description: "Interage diretamente com leads no WhatsApp, qualifica de acordo com o playbook da empresa e agenda reuniões diretamente no calendário.",
      tech: ["Qualificar leads", "Responder clientes 24/7", "Agendar reuniões", "Atualizar CRM"],
      output: "lead.qualify() -> Agendado para Quinta-feira às 15:00. Link da reunião enviado ao WhatsApp.",
    },
    {
      number: "04",
      title: "Agente Financeiro",
      role: "Faturamento & Cobrança Automática",
      icon: DollarSign,
      description: "Emite links de pagamento e Pix, envia alertas amigáveis de cobrança e faz a conciliação automática ligando o banco ao CRM.",
      tech: ["Emitir Notas Fiscais", "Cobrar inadimplentes", "Conciliar Pix/Cartão", "Gerar links Pix"],
      output: "empresa.invoice_issued() -> Pix gerado. Webhook de faturamento detectado. Atualizando status no Supabase.",
    },
    {
      number: "05",
      title: "Dev-Agent (AI Developer)",
      role: "Automação e Deploy de Microserviços",
      icon: Cpu,
      description: "Cria webhooks, monitora a infraestrutura do ecossistema NexSimple e executa correções autônomas em scripts de integração.",
      tech: ["Integrar sistemas", "Criar webhooks", "Corrigir bugs", "Monitorar servidores"],
      output: "git commit -m \"fix: webhook payload validation error\" -> pipeline success. Deploy concluído.",
    },
  ];

  useGSAP(() => {
    if (!containerRef.current) return;
    
    // Highlight step cards as they pass through the viewport center
    const stepsElements = containerRef.current.querySelectorAll(".agent-step-item");
    stepsElements.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 35%",
          toggleActions: "play reverse play reverse",
          scrub: 0.3,
        },
      });

      // Give a tiny glow highlight to the center icon when active
      const icon = el.querySelector(".agent-icon-wrap");
      if (icon) {
        gsap.to(icon, {
          borderColor: "hsl(38 80% 60%)",
          scale: 1.12,
          backgroundColor: "hsl(38 33% 10%)",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 40%",
            toggleActions: "play reverse play reverse",
            scrub: 0.3,
          }
        });
      }
    });
  }, { scope: containerRef });

  return (
    <section id="arquitetura" ref={containerRef} className="py-32 bg-background relative overflow-hidden">
      {/* Decorative vertical lights */}
      <div className="absolute right-[-10%] top-[20%] w-[350px] h-[350px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-[-15%] bottom-[10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-2 border border-primary/20 bg-background/60 px-3.5 py-1.5 rounded-sm mb-6 backdrop-blur-md">
            <Cpu className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-primary/80 font-bold">
              Ecossistema NexSimple
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl text-foreground mb-6 leading-tight tracking-tight">
            Pipeline de Agentes <em className="text-primary not-italic italic">Verticais.</em>
          </h2>
          <p className="text-[16px] text-muted-foreground max-w-xl mx-auto leading-[1.65] font-light">
            Sua empresa não precisa de ferramentas avulsas. Precisa de agentes verticais que recebem o input, geram o ativo, distribuem e cuidam do caixa integrados na mesma pipeline.
          </p>
        </div>

        {/* Steps Pipeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Glowing particle timeline track indicator */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-primary/30 via-primary/5 to-transparent -translate-x-1/2 pointer-events-none hidden sm:block" />

          <div className="flex flex-col">
            {steps.map((step, idx) => (
              <AgentStep key={idx} {...step} index={idx} />
            ))}
          </div>
        </div>

        {/* Connect footer */}
        <div className="flex flex-col items-center justify-center mt-16">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/20 bg-background mb-4">
            <ArrowDown className="w-4 h-4 text-primary/70 animate-bounce" />
          </div>
          <span className="text-[10px] tracking-[0.25em] text-muted-foreground/60 uppercase">
            Fluxo de entrega contínua de IA
          </span>
        </div>
      </div>
    </section>
  );
};
