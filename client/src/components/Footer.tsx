import { Github } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold font-display text-foreground mb-2">Hammad Tariq</h3>
            <p className="text-muted-foreground">
              Senior mobile and full-stack developer. Islamabad.
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://github.com/hammad-tariq"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://stackoverflow.com/users/4578513/hammad-tariq"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-label="Stack Overflow">
                <path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.134v6.404h15.008zM6.111 19.859H16.85v-2.137H6.111v2.137zm.259-4.852l10.48 2.189.451-2.07-10.48-2.187-.451 2.068zm1.359-5.278l9.705 4.53.903-1.95-9.705-4.53-.903 1.95zm2.715-4.785l8.217 6.855 1.359-1.62-8.217-6.853-1.359 1.618zM15.751 0l-1.746 1.294 6.405 8.604 1.746-1.294L15.751 0z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Hammad Tariq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
