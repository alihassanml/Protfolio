import type { ReactNode } from "react";

/** Opening of an inner page: the title and a short standfirst. */
export default function PageIntro({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="wrap pb-16 pt-20 md:pb-24 md:pt-28">
      <h1 className="display max-w-[18ch]">{title}</h1>
      {children && <div className="lead mt-8 max-w-2xl">{children}</div>}
    </header>
  );
}
