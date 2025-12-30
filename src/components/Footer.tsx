import { Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import logo from '@/assets/img/logo/minha-logo.png'

export const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border py-12 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">

        <img
          src={logo}
          alt="Elis Pethke Logo"
          className="h-10 w-auto object-contain"
        />
        <span className="sr-only">Elis Pethke</span>

        <div className="text-center md:text-auto">
          <h3 className="font-heading font-bold text-lg">Elis Pethke</h3>
          <p className="text-sm text-muted-foreground mt-1">
            © {new Date().getFullYear()} All rights reserved - Developed by Elis Pethke.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <a
              href="https://github.com/elispethke"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a
              href="https://www.linkedin.com/in/elisangelapethke/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="mailto:elispethke@gmail.com" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  )
}
