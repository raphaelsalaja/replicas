import { FoundationFrame } from "@/components/foundations";
import { StyleCanvas } from "@/components/style-canvas";
import { getBrand } from "@/lib/brand";
import { getFoundation } from "@/lib/foundations";
import type { StyleId } from "@/lib/styles";

export default async function AppLayout({ children, params }: LayoutProps<"/[style]">) {
  const style = (await params).style as StyleId;
  const [{ colors, typography, radius, shadows, motion }, identity] = await Promise.all([getFoundation(style), getBrand(style)]);

  return (
    <StyleCanvas
      style={style}
      foundations={
        <>
          <FoundationFrame slug="brand" data={{ families: typography.families, identity }} />
          <FoundationFrame slug="colors" data={{ colors }} />
          <FoundationFrame slug="motion" data={{ motion }} />
          <FoundationFrame slug="radius" data={{ radius }} />
          <FoundationFrame slug="shadows" data={{ shadows }} />
          <FoundationFrame slug="typography" data={{ typography }} />
        </>
      }
    >
      {children}
    </StyleCanvas>
  );
}
