import React from "react";

interface DebugPropsProps {
  label?: string;
  data?: any;
}

export default function DebugProps({ label, data }: DebugPropsProps) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div style={{ background: "#222", color: "#0ff", padding: "10px", fontSize: "12px", overflowX: "auto" }}>
      <strong>[DEBUG: {label}]</strong>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
