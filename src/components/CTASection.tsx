import { motion } from "framer-motion";
import { useState } from "react";

const CTASection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
      </div>
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-sm font-mono text-primary uppercase tracking-widest">Early Access</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Take Back Your <span className="text-gradient-genome">Genetic Identity</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Join the waitlist and be among the first to secure your genome on a truly decentralized infrastructure.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-6 rounded-xl border border-primary/30 bg-primary/5 glow-border"
            >
              <div className="text-2xl mb-2">🧬</div>
              <p className="text-primary font-semibold">You're on the list!</p>
              <p className="text-muted-foreground text-sm mt-1">We'll notify you when ShelbyGenome launches on testnet.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-[var(--shadow-glow)] whitespace-nowrap"
              >
                Join Waitlist
              </button>
            </form>
          )}

          <p className="text-xs text-muted-foreground mt-4">No spam. Unsubscribe anytime. Built on Shelby Testnet.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
