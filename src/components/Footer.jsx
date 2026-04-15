import { Globe, Mail } from 'lucide-react'
import { LinkedinIcon as Linkedin } from '@/components/icons/LinkedinIcon'

export default function Footer() {
  return (
    <footer className="bg-surface-primary border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold font-heading text-text-primary mb-1">
              Microbeworks Scientific Pvt. Ltd.
            </h3>
            <p className="text-xs text-text-muted mb-4">© 2025 Microbeworks | All Rights Reserved</p>

            <div className="mt-4">
              <p className="text-sm font-semibold text-text-primary mb-2">Address:</p>
              <p className="text-sm text-text-secondary leading-relaxed">
                C-CAMP<br />
                Bellary Road, GKVK post<br />
                Bengaluru 560065
              </p>
            </div>
          </div>

          {/* Logo & Tagline */}
          <div className="flex flex-col items-center justify-center">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-2">
                <div>
                  <span className="text-3xl font-bold font-heading">
                    <span className="text-brand-lime">M</span>
                    <span className="text-text-primary text-2xl">icrobe</span>
                  </span>
                  <span className="text-text-primary text-2xl font-heading block -mt-1 ml-5">works</span>
                </div>
                <div className="w-px h-10 bg-border-accent"></div>
                <span className="text-[11px] text-text-muted leading-tight text-left">
                  sustainable futures from<br />microbe-inspired solutions
                </span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start md:items-end">
            <p className="text-sm font-semibold text-text-primary mb-4">Contact us:</p>
            <div className="flex gap-4">
              <a
                href="https://microbeworksscientific.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border-accent flex items-center justify-center text-brand-lime hover:bg-brand-lime/10 hover:border-brand-lime/30 transition-all duration-300"
                aria-label="Website"
              >
                <Globe size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/microbeworks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border-accent flex items-center justify-center text-brand-lime hover:bg-brand-lime/10 hover:border-brand-lime/30 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:microbeworks@microbeworksscientific.com"
                className="w-10 h-10 rounded-full border border-border-accent flex items-center justify-center text-brand-lime hover:bg-brand-lime/10 hover:border-brand-lime/30 transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border-subtle text-center">
          <p className="text-xs text-text-muted">
            Developed and Managed by{' '}
            <a
              href="#"
              className="text-brand-cyan hover:text-brand-lime transition-colors"
            >
              Webnique Digital Solutions pvt ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
