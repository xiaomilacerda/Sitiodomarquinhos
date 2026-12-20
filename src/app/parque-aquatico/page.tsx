import VisitorGuide from "@/components/sections/VisitorGuide";
import { guideByPath } from "@/config/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideByPath("/parque-aquatico");
export const metadata = pageMetadata(
  guide.title,
  guide.description,
  guide.path,
);

export default function Page() {
  return <VisitorGuide guide={guide} />;
}
