
export default function StarBackground() {
  return (
    <div className="cosmic-background">
      {/* Animated small stars */}
      <div className="star-layer star-layer-small" />

      {/* Animated large stars */}
      <div className="star-layer star-layer-large" />

      {/* Twinkling glow */}
      <div className="star-glow" />

      {/* Shooting stars */}
      <div className="shooting-stars">
        <span className="meteor meteor-one" />
        <span className="meteor meteor-two" />
        <span className="meteor meteor-three" />
      </div>
    </div>
  );
}
