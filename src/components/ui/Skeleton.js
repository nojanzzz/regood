export default function Skeleton({ width, height, className = "", rounded = false }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{
        width: width || "100%",
        height: height || 20,
        borderRadius: rounded ? "var(--radius-full)" : "var(--radius-md)",
      }}
    />
  );
}
