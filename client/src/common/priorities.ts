export const PRIORITIES = {
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
} as const;

export type PriorityKey = keyof typeof PRIORITIES;
