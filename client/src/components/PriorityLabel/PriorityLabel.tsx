import type { Priority } from "../../types";
import "./PriorityLabel.scss";

interface PriorityLabelProps {
  priority: Priority;
}

export default function PriorityLabel({ priority }: PriorityLabelProps) {
  return <strong className={`PriorityLabel_${priority}`}>{priority}</strong>;
}
