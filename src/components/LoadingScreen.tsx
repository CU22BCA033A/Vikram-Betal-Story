export function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-title display-font glow-text">Vikram &amp; Betal</div>
      <div className="loading-bar">
        <div className="loading-bar-fill" />
      </div>
      <div style={{ opacity: 0.6, fontSize: '0.9rem', letterSpacing: '0.05em' }}>weaving the banyan tree…</div>
    </div>
  )
}
