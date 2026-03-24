import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-sm font-mono text-primary">Decentralized Bio-Vault · Powered by Shelby Protocol</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Own Your <br />
            <span className="text-gradient-genome">Genetic Identity</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            A decentralized vault for storing and managing your whole genome sequencing data.
            100% ownership. Zero compromises. Powered by Shelby Protocol & Aptos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#cta">
              <button className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-[var(--shadow-glow)] w-full sm:w-auto">
                Launch Your Vault
              </button>
            </a>
            <a href="https://docs.staging.shelby.xyz/protocol" target="_blank" rel="noreferrer">
              <button className="px-8 py-3.5 rounded-lg border border-border bg-secondary text-secondary-foreground font-semibold hover:border-primary/40 transition-all w-full sm:w-auto">
                Read Whitepaper
              </button>
            </a>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-3 max-w-2xl mx-auto gap-8"
        >
          {[
            { value: "100GB+", label: "Genome Support" },
            { value: "< 2s", label: "Retrieval Latency" },
            { value: "100%", label: "Data Ownership" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-mono text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
