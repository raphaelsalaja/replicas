import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";

export default function DocsLayout({ children }: LayoutProps<"/[style]">) {
  return (
    <div className="shell">
      <Sidebar />
      <div className="page">{children}</div>
      <SiteFooter />
    </div>
  );
}
