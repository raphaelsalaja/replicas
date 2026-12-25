import { FoundationFrame } from "@/components/foundations";
import { StyleCanvas } from "@/components/style-canvas";
import { getBrands } from "@/lib/brand";
import { getFoundation } from "@/lib/foundations";
import type { StyleId } from "@/lib/styles";

export default async function AppLayout({ children, params }: LayoutProps<"/[style]">) {
  const style = (await params).style as StyleId;
  const [{ brand, colors, typography, radius, shadows, motion }, brands] = await Promise.all([getFoundation(style), getBrands()]);

  return (
    <StyleCanvas
      style={style}
      foundations={
        <>
          <FoundationFrame slug="brand" data={{ brand, families: typography.families, identity: brands[style] }} />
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
