import { getStatusMeta } from "../data/constants";

export default function StatusChip({ statusId, size = "md" }) {
  const meta = getStatusMeta(statusId);
  return <span className={`status-chip status-chip--${meta.tone} status-chip--${size}`}>{meta.label}</span>;
}
