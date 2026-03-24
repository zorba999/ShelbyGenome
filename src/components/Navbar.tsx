import { motion } from "framer-motion";
import { WalletSelector } from "@aptos-labs/wallet-adapter-ant-design";
import "@aptos-labs/wallet-adapter-ant-design/dist/index.css";
// We need to override the Antd styles occasionally but it should look ok default

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/70"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="text-gradient-genome font-mono font-bold text-sm">SG</span>
          </div>
          <span className="font-display font-semibold text-lg text-foreground">
            Shelby<span className="text-primary">Genome</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#problem" className="hover:text-primary transition-colors">Problem</a>
          <a href="#solution" className="hover:text-primary transition-colors">Solution</a>
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#why-shelby" className="hover:text-primary transition-colors">Why Shelby</a>
        </div>

        <WalletSelector />
      </div>
    </motion.nav>
  );
};

export default Navbar;
