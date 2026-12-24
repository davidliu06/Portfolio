import { PortfolioPage } from "@/components/portfolio-page";
import { portfolioMetadata } from "@/data/portfolios";

export const metadata = portfolioMetadata("robotics");

export default function RoboticsPage() {
  return <PortfolioPage focus="robotics" />;
}
