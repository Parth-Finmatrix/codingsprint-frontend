import Link from "next/link";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const socialLinks = [
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaGithub, href: "#", label: "GitHub" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
];

const quickLinks = [
  { name: "Home", href: "/home" },
  { name: "Tutorials", href: "/tutorials" },
  { name: "About", href: "/about" },
  // { name: "Contact", href: "/contact" },
  // { name: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t-2 z-50">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {/* Top section */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight">
              Coding<span className="text-primary">Sprints</span>
            </h3>

            <p className="text-muted-foreground text-base leading-relaxed max-w-md">
              CodingSprints is a learning platform focused on practical
              tutorials, modern web technologies, and real-world development
              workflows.
            </p>

            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  className="flex h-9 w-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition hover:text-foreground  underline-offset-4"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground">
              Stay Updated
            </h4>
            <p className="mb-4 text-base text-muted-foreground">
              Subscribe to receive new tutorials and updates directly in your
              inbox.
            </p>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-10"
              />
              <Button className="h-10 px-6">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CodingSprints. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
