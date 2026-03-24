import { motion } from "framer-motion";
import { ShieldAlert, Database, Eye, Lock } from "lucide-react";

const problems = [
  {
    icon: ShieldAlert,
    title: "Centralized Silos",
    description: "Your genomic data sits in corporate databases (23andMe, Google Cloud, hospital servers) that you have no control over.",
  },
  {
    icon: Database,
    title: "Massive File Sizes",
    description: "Whole Genome Sequencing files exceed 100GB per person. Traditional decentralized storage is too slow and expensive.",
  },
  {
    icon: Eye,
    title: "Privacy Violations",
    description: "Companies can share, sell, or lose your genetic data. A single breach exposes your biological identity forever.",
  },
  {
    icon: Lock,
    title: "No Access Control",
    description: "You cannot grant a doctor temporary access to only the relevant section of your genome without exposing everything.",
  },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-mono text-primary uppercase tracking-widest">The Problem</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">Your DNA Is Not Yours</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            The most sensitive data you possess — your genetic code — is currently held hostage by centralized platforms with zero accountability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card glow-border-hover transition-all group"
            >
              <div className="w-11 h-11 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-4">
                <problem.icon className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
