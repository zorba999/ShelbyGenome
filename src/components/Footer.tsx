const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="text-gradient-genome font-mono font-bold text-xs">SG</span>
            </div>
            <span className="font-display font-semibold text-foreground">
              Shelby<span className="text-primary">Genome</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="https://docs.staging.shelby.xyz/protocol" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Docs</a>
            <a href="https://github.com/zorba999/shelby-genome-vault" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">GitHub</a>
            <a href="https://discord.gg/shelbyprotocol" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Discord</a>
          </div>

          <p className="text-xs text-muted-foreground font-mono">
            Built on Shelby Protocol × Aptos © 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
