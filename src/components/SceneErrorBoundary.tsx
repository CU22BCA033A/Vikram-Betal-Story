import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * A safety net around the 3D Canvas: React Three Fiber doesn't recover from
 * render-time errors on its own, and without a boundary a single bad asset
 * or WebGL hiccup can blank the entire page. This keeps the failure local
 * and gives a friendly way back in instead of a dead screen.
 */
export class SceneErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: unknown) {
    console.error('Scene error caught by boundary:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            background: 'linear-gradient(160deg, #ffb703, #ff6b6b 45%, #8338ec)',
            textAlign: 'center',
            padding: '2rem',
          }}
        >
          <div style={{ fontSize: '3rem' }}>✨🦇✨</div>
          <div className="display-font" style={{ fontSize: '1.6rem', color: '#fff' }}>
            Oops! The magic tree needs a moment.
          </div>
          <button className="btn" onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
