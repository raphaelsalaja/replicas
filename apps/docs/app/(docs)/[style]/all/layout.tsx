import { StyleCanvas } from "@/components/style-canvas";
import type { StyleId } from "@/lib/styles";

// The comparison has no foundations on its canvas, so its pages don't carry them.
export default async function AllLayout({ children, params }: LayoutProps<"/[style]">) {
  return <StyleCanvas style={(await params).style as StyleId}>{children}</StyleCanvas>;
}
