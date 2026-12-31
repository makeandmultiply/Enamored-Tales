import { pageMetadata, PageSchema } from "@/data/seo";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export const metadata = pageMetadata("/portfolio");

export default function PortfolioPage() {
  return <><PageSchema path="/portfolio" /><PortfolioGallery /></>;
}
