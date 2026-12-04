import { gmailHref, site, whatsappHref } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

/** The last screen of every page: one question and three direct ways to answer it. */
export default function Closing({ t, title }: { t: Dictionary; title?: string }) {
  const whatsapp = whatsappHref(t.messages.whatsappGreeting);
  const routes = [
    { label: t.contactRoutes.email, detail: site.email, href: gmailHref(t.messages.emailSubject) },
    ...(whatsapp ? [{ label: t.contactRoutes.whatsapp, detail: t.contactRoutes.whatsappDetail, href: whatsapp }] : []),
    { label: t.contactRoutes.call, detail: t.contactRoutes.callDetail, href: site.links.calendly },
  ];

  return (
    <section aria-labelledby="closing-heading" className="border-t border-rule">
      <div className="wrap py-24 md:py-32">
        <h2 id="closing-heading" className="display max-w-[16ch]">
          {title ?? t.closing.title}
        </h2>
        <p className="lead mt-6 max-w-xl">{t.closing.lead}</p>

        <ul className="mt-14 grid border-t border-rule md:grid-cols-3">
          {routes.map((route) => (
            <li key={route.href} className="border-b border-rule md:border-b-0 md:border-e md:last:border-e-0">
              <a
                href={route.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-center justify-between gap-6 py-8 transition-colors hover:bg-panel md:px-8 md:first:ps-0 md:hover:first:ps-8"
              >
                <span className="min-w-0">
                  <span className="item block transition-colors group-hover:text-signal">{route.label}</span>
                  <span className="mt-2 block break-words text-paper-soft">{route.detail}</span>
                </span>
                <span aria-hidden className="inline-block text-2xl transition-colors group-hover:text-signal rtl:-scale-x-100">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
