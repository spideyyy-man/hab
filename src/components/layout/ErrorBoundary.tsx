import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  failed: boolean;
}

/**
 * If a section throws (e.g. an animation plugin error), show a calm fallback
 * instead of a blank page. Nav, bag and footer live outside and keep working.
 */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('HAB section failed to render', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section role="alert" className="container-x flex min-h-[70svh] flex-col items-start justify-center gap-6 py-32">
        <p className="label text-ink-soft">Something went wrong</p>
        <h1 className="display text-[length:var(--fs-display-m)]">This page didn’t load properly.</h1>
        <button type="button" className="hab-btn" style={{ '--btn-bg': 'var(--ink)', '--btn-fg': 'var(--paper)', '--btn-border': 'var(--ink)' } as React.CSSProperties} onClick={() => location.reload()}>
          Reload
        </button>
      </section>
    );
  }
}
