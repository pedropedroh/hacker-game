import "./AppIcon.css";

export function AppIcon({ kind }: { kind: string }) {
  return <span className="orbit-icon" data-icon={kind} aria-hidden="true"><i /></span>;
}
