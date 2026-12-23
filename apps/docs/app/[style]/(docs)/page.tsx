import { Wall } from "@/components/wall";
import { homeComponent } from "@/lib/navigation-items";
import { defaultStyle } from "@/lib/styles";

export const metadata = { title: { absolute: "Replicas" } };

// Shows every app, so only the default style's copy is built. The proxy sends everyone there.
export const generateStaticParams = () => [{ style: defaultStyle }];

export default function Home() {
  return <Wall slug={homeComponent} />;
}
