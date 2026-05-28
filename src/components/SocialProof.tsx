import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { CountUp } from "@/components/motion/CountUp";
import { fadeUp } from "@/lib/animations/variants";

export const SocialProof = () => {
  const clients = [
    { label: "Saúde · Oftalmologia", name: "Íris" },
    { label: "Beleza & Serviços", name: "Lari" },
    { label: "Confidencial", name: "+ outros" },
  ];

  const stats: { value: number; label: string; suffix?: string }[] = [
    { value: 24, label: "Cobertura", suffix: "h" },
    { value: 8, label: "Sub-agentes ativos", suffix: "+" },
    { value: 0, label: "Ligação perdida" },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal>
              <div className="section-label mb-4">Diferencial</div>
              <h2 className="font-serif text-3xl sm:text-5xl text-foreground leading-tight mb-4">
                Atendo múltiplas empresas — <em className="text-primary not-italic italic">com metodologia</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
                Não sou exclusivo de uma empresa porque não preciso ser. Cada cliente tem seu próprio sistema, isolado e dedicado. Minha metodologia foi feita para rodar em paralelo sem perder qualidade.
              </p>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Isso também significa que o que aprendo com cada setor melhora o que entrego nos outros.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-serif text-4xl text-primary mb-1">
                      <CountUp to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-[11px] tracking-widest uppercase text-muted-foreground/70">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal direction="left">
            <div className="grid grid-cols-1 gap-px bg-border rounded-sm overflow-hidden glass">
              <div className="bg-card/80 p-5 flex items-center justify-center gap-3 relative">
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-primary"
                />
                <span className="text-xs text-primary font-medium tracking-wider uppercase">
                  Daniel — Engenheiro de IA
                </span>
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                  className="w-1.5 h-1.5 rounded-full bg-primary"
                />
              </div>
              <StaggerGroup stagger={0.08} className="contents">
                {clients.map((c) => (
                  <motion.div
                    key={c.name}
                    variants={fadeUp}
                    className="bg-card/50 p-6 flex items-center justify-between"
                  >
                    <div>
                      <div className="section-label mb-1">{c.label}</div>
                      <div className="font-serif text-xl text-foreground">{c.name}</div>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  </motion.div>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
