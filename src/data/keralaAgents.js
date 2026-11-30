// Sample partner-agent counts per Kerala district, for demo purposes.
export const districtAgentCounts = {
  Thiruvananthapuram: 14,
  Kollam: 7,
  Pathanamthitta: 2,
  Alappuzha: 5,
  Kottayam: 6,
  Idukki: 1,
  Ernakulam: 16,
  Thrissur: 9,
  Palakkad: 4,
  Malappuram: 5,
  Kozhikode: 10,
  Wayanad: 0,
  Kannur: 6,
  Kasaragod: 1,
};

export const TIERS = [
  { label: "No Agents Yet", color: "#cbd5e1", min: 0, max: 0 },
  { label: "Few Agents (1-3)", color: "#f59e0b", min: 1, max: 3 },
  { label: "Growing Network (4-8)", color: "#3b82f6", min: 4, max: 8 },
  { label: "Well Covered (9+)", color: "#16a34a", min: 9, max: Infinity },
];

export function getTierForCount(count) {
  return TIERS.find((tier) => count >= tier.min && count <= tier.max) ?? TIERS[0];
}
