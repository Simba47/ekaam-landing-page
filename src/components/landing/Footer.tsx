import logo from "@/assets/ekaam-logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Ekaam AI" className="h-7 w-7" />
          <p className="text-sm text-muted-foreground">
            Create more. <span className="text-foreground">Sound like you.</span>
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          © 2026 Ekaam AI · Made in India 🇮🇳
        </p>
      </div>
    </footer>
  );
}
