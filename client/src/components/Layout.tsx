import { useEffect, type ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function Layout({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  useEffect(() => {
    if (title) document.title = title;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
