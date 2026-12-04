export const site = {
  name: "Ali Hassan",
  handle: "alihassanml",
  role: "AI Engineer",
  fullRole: "AI Engineer & Data Scientist",
  location: "Lahore, Punjab, Pakistan",
  url: "https://alihassanml.vercel.app",
  email: "alihassanbscs99@gmail.com",
  /** WhatsApp number in international format, digits only (e.g. 923001234567).
   * The floating WhatsApp button is hidden while this is empty. */
  whatsapp: "923048630925" as string,
  links: {
    github: "https://github.com/alihassanml",
    linkedin: "https://linkedin.com/in/alihassanml",
    kaggle: "https://www.kaggle.com/alihassanml",
    twitter: "https://twitter.com/alihassanml",
    upwork: "https://www.upwork.com/freelancers/~01953889c1a81debc4",
    calendly: "https://calendly.com/alihassanbscs99/30min",
  },
  formEndpoint: "https://api.web3forms.com/submit",
  formKey: "085bf96a-4f05-4290-bbbe-8f03aab68c0e",
} as const;

/** GitHub figures for github.com/alihassanml. Every page reads these, so
 * update them here only. */
export const github = { repos: 150, stars: 298 } as const;

export const stats = [
  { value: github.repos, suffix: "", label: "Public repositories" },
  { value: github.stars, suffix: "", label: "GitHub stars earned" },
  { value: 40, suffix: "+", label: "AI systems shipped" },
  { value: 12, suffix: "+", label: "Client systems delivered" },
] as const;

/** Public profiles, in display order. Calendly is a booking link, not a profile. */
export const profiles = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Kaggle", href: site.links.kaggle },
  { label: "Upwork", href: site.links.upwork },
  { label: "X", href: site.links.twitter },
] as const;

/** Opens a WhatsApp chat with a first message in the visitor's language; null while no number is set. */
export function whatsappHref(greeting: string) {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(greeting)}`
    : null;
}

/** Opens Gmail's compose window, addressed and with a subject. */
export function gmailHref(subjectTemplate: string) {
  const subject = subjectTemplate.replace("{site}", site.url.replace(/^https?:\/\//, ""));
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}`;
}
