import { PortfolioPage } from "@/components/portfolio-page";
import { portfolioMetadata } from "@/data/portfolios";

export const metadata = portfolioMetadata("mechanical");

export default function MechanicalPage() {
  return <PortfolioPage focus="mechanical" />;
}
