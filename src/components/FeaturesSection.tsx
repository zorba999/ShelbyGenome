import { motion } from "framer-motion";
import { ShieldCheck, Zap, Clock, FileSearch } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Privacy-Preserving Storage",
    description: "Raw genomic bitstreams are encrypted client-side and distributed across Shelby nodes. Only you hold the key.",
  },
  {
    icon: Clock,
    title: "Timed Access Control",
    description: "Grant doctors or AI tools temporary, segment-specific access (e.g., 48h) via Aptos smart contracts. Auto-expires.",
  },
  {
    icon: Zap,
    title: "High-Speed AI Inference",
    description: "Shelby's dedicated fiber RPC network ensures AI models can scan massive genomic datasets without latency.",
  },
  {
    icon: FileSearch,
    title: "Immutable Audit Trail",
    description: "Every access request is permanently recorded on the Aptos ledger. Know exactly who accessed your data and when.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative bg-card/30">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-mono text-primary uppercase tracking-widest">Features</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">Built for Genomic Scale</h2>
          <p className="text-muted-foreground text-lg">
            Every component engineered for the unique demands of 100GB+ biological data.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card glow-border-hover transition-all"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
