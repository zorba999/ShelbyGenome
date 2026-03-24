import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  { label: "USER", desc: "Encrypts & uploads genome" },
  { label: "SHELBY", desc: "Distributes across nodes" },
  { label: "APTOS", desc: "Records on-chain metadata" },
  { label: "ACCESS", desc: "Timed grants to researchers" },
];

const SolutionSection = () => {
  return (
    <section id="solution" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container relative mx-auto px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-mono text-primary uppercase tracking-widest">The Solution</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6">
              Your Genome, <br /> <span className="text-gradient-genome">Your Rules</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              ShelbyGenome distributes your encrypted genomic data across Shelby's decentralized network while
              Aptos smart contracts enforce <strong className="text-foreground">Timed Access Control (TAC)</strong>—granting
              researchers or AI tools temporary, segment-specific access without ever transferring your full file.
            </p>
            <div className="space-y-3">
              {[
                "Client-side encryption before upload",
                "Distributed across Shelby storage providers",
                "Smart-contract-enforced access windows",
                "Full audit trail on Aptos ledger",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm text-secondary-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Flow diagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-2xl border border-border bg-card p-8 glow-border">
              <p className="text-xs font-mono text-muted-foreground mb-6 uppercase tracking-widest">Upload Flow</p>
              <div className="space-y-4">
                {steps.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center shrink-0">
                      <span className="font-mono text-primary text-[10px] font-bold">{step.label}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground font-medium">{step.desc}</p>
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-primary/40 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
