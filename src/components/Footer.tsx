import Image from "next/image";
import Link from "next/link";
import { company, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 inline-block">
              <span className="relative block h-14 w-[220px] overflow-hidden rounded-md bg-white">
                <Image
                  src="/logo.jpg"
                  alt="Highway Nexa — Highway Consultancy & IT Solutions"
                  fill
                  className="object-contain object-left p-1.5"
                  sizes="220px"
                />
              </span>
            </Link>
            <p className="mb-4 max-w-md text-sm text-muted">{company.tagline}</p>
            <p className="mb-2 text-sm text-muted/80">
              Field surveys · Camera install · Security · Pan-India
            </p>
            <p className="text-sm text-muted/80">
              {company.location} · {company.email}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
              Pages
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li className="pt-2 text-xs leading-relaxed text-muted/70">
                Survey accuracy depends on video quality, camera angle, and
                operator setup. Validate sample counts against manual checks.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted/60">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
