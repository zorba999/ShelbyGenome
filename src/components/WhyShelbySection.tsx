import { motion } from "framer-motion";

const reasons = [
  {
    metric: "10 Gbps+",
    label: "Dedicated Bandwidth",
    description: "Shelby runs on private fiber, not the public internet. Genomic streams flow at full speed.",
  },
  {
    metric: "< 50ms",
    label: "RPC Latency",
    description: "Purpose-built RPC nodes minimize round-trip time for read-heavy medical AI workloads.",
  },
  {
    metric: "Erasure Coded",
    label: "Data Resilience",
    description: "Clay erasure coding splits and replicates your data — no single node failure can lose your genome.",
  },
  {
    metric: "On-Chain",
    label: "Verifiable Ownership",
    description: "Aptos records prove you registered the blob. Immutable timestamps, merkle roots, and access logs.",
  },
];

const WhyShelbySection = () => {
  return (
    <section id="why-shelby" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-mono text-primary uppercase tracking-widest">Why Shelby?</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            The Only Protocol for <span className="text-gradient-genome">Life-Scale Data</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Other decentralized storage solutions suffer from high latency and small blob limits.
            Shelby is the only protocol capable of handling the high-speed "read-heavy" requirements of modern genomic analysis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card text-center glow-border-hover transition-all"
            >
              <div className="text-2xl font-bold font-mono text-gradient-genome mb-1">{reason.metric}</div>
              <div className="text-sm font-semibold text-foreground mb-3">{reason.label}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyShelbySection;
