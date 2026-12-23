import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";

// Sits above [style], so switching style swaps the page and leaves the sidebar as it was.
export default function PagesLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="columns">
        <Sidebar />
        {children}
      </div>
      <SiteFooter />
    </>
  );
}
