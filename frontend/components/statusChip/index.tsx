import { Badge } from "@mantine/core";
import { MEMBER_STATUS_LABELS } from "@/constants";
import type { MemberStatus } from "@/lib/members";
import styles from "./style.module.css";

interface StatusChipProps {
  status: MemberStatus;
}

export default function StatusChip({ status }: StatusChipProps) {
  return (
    <Badge className={styles.chip} data-status={status}>
      {MEMBER_STATUS_LABELS[status]}
    </Badge>
  );
}
