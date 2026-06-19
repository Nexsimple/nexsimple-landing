import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { fadeUp } from "@/lib/animations/variants";

import danielAlvesImg from "@/assets/daniel-alves.png";

export const Benefits = () => {
  const stack = [
    "Agentes IA", "WhatsApp API", "n8n", "Supabase", "Next.js",
    "Deploy & DevOps", "Stripe / Mercado Pago", "Google Calendar API", "Automação",
  ];

  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const portrait = sectionRef.current.querySelector(".benefits-portrait");
    if (!portrait) return;
    const ctx = gsap.context(() => {
      gsap.to(portrait, {
        y: -80,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section id="sobre" ref={sectionRef} className="py-24 relative">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="section-label mb-8">Sobre</div>
        </Reveal>
        <div className="grid lg:grid-cols-[280px_1fr] gap-12 items-start">
          <Reveal direction="right">
            <div className="benefits-portrait aspect-[3/4] rounded-sm relative overflow-hidden flex items-end p-6 border border-primary/30 shadow-[0_0_35px_rgba(212,175,55,0.25)] group transition-all duration-500 hover:shadow-[0_0_50px_rgba(212,175,55,0.4)]">
              <img
                src={danielAlvesImg}
                alt="Daniel Alves"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent pointer-events-none" />
              
              {/* Subtle gold accent line inside */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-70" />
              
              <span className="relative section-label text-foreground bg-background/60 backdrop-blur-sm border-primary/20">Daniel Alves · Brasil</span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground leading-[1.1] mb-6 max-w-2xl">
                Aprendi <em className="text-primary not-italic italic">construindo.</em>
                <br />
                Não em sala de aula.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[15px] text-muted-foreground leading-[1.7] mb-4 font-light">
                Sou desenvolvedor full-stack e engenheiro de IA aplicada. Meu core é{" "}
                <span className="text-foreground/90">tech business</span> — uno visão de negócio com
                execução técnica. Hoje gerencio projetos que vão de agentes de WhatsApp a plataformas
                com infraestrutura em nuvem.
              </p>
              <p className="text-[15px] text-muted-foreground leading-[1.7] mb-4 font-light">
                Atendo empresas que precisam de IA funcionando de verdade — não de PowerPoint.
              </p>
              <p className="text-[15px] text-muted-foreground leading-[1.7] font-light">
                Trabalho na camada onde o sistema fala com o banco, com o gateway de pagamento e com
                o cliente — e decide em milissegundos.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <StaggerGroup stagger={0.04} className="flex flex-wrap gap-2 mt-8">
                {stack.map((s) => (
                  <motion.span
                    key={s}
                    variants={fadeUp}
                    whileHover={{ y: -2, borderColor: "hsl(38 33% 70%)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-[11px] px-3 py-1.5 glass rounded-sm text-muted-foreground cursor-default"
                  >
                    {s}
                  </motion.span>
                ))}
              </StaggerGroup>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
