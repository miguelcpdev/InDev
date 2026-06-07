import { getStatusMeta, getRequestStatusMeta } from "../data/constants";

export default function StatusChip({ statusId, size = "md", kind = "project" }) {
  const meta = kind === "request" ? getRequestStatusMeta(statusId) : getStatusMeta(statusId);
  return <span className={`status-chip status-chip--${meta.tone} status-chip--${size}`}>{meta.label}</span>;
}
