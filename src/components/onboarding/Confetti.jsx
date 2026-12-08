// Confetti canvas shown on submit
// Same markup as your onboarding page. The brief itself is drawn into these by lib/initOnboarding.js.
export default function Confetti() {
  return (
    <canvas id="fxc" aria-hidden="true" style={{ position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "90" }}>
    </canvas>
  );
}
