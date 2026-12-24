export function portfolioOrigin(from: string | null) {
  return from === "mechanical" || from === "electrical" || from === "robotics" ? from : null;
}
