const conditionStyles = {
  new: "badge-new",
  like_new: "badge-like-new",
  good: "badge-good",
  used: "badge-used",
};

const conditionLabels = {
  new: "New",
  like_new: "Like New",
  good: "Good",
  used: "Used",
};

export default function Badge({ condition, className = "" }) {
  return (
    <span className={`badge ${conditionStyles[condition] || "badge-used"} ${className}`}>
      {conditionLabels[condition] || condition}
    </span>
  );
}
