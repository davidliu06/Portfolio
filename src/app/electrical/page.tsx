import { PortfolioPage } from "@/components/portfolio-page";
import { portfolioMetadata } from "@/data/portfolios";

export const metadata = portfolioMetadata("electrical");

export default function ElectricalPage() {
  return <PortfolioPage focus="electrical" />;
}
