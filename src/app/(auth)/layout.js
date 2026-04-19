export const metadata = {
  title: "ReGoods — Sign In",
};

export default function AuthLayout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "var(--color-bg-primary)",
      }}
    >
      {/* Background decorations */}
      <div
        style={{
          position: "absolute",
          top: "-30%",
          right: "-20%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.06), transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-30%",
          left: "-20%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.04), transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 480, padding: "40px 20px" }}>
        {children}
      </div>
    </div>
  );
}
