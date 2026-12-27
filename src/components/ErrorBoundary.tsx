import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: (reset: () => void) => ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
}

// Class components are the only way to catch render errors in React today
// (there's no hook equivalent of componentDidCatch/getDerivedStateFromError).
// Without this, any unhandled error thrown while rendering a component
// unmounts the whole React tree and leaves the visitor staring at a blank
// white page with no way back.
export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Swap this for real error reporting (Sentry, LogRocket, etc.) when one
    // is wired up. Logging keeps the error visible in the console during
    // development instead of failing silently.
    console.error("RaceCore crashed:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback(this.handleReset);
      }
      return (
        <div className="flex flex-col items-center justify-center text-center min-h-[50vh] px-5 py-24">
          <i className="fas fa-triangle-exclamation text-red text-4xl mb-6" aria-hidden="true"></i>
          <h1 className="text-white text-xl sm:text-2xl font-black uppercase mb-3">
            Something went wrong
          </h1>
          <p className="text-text-muted mb-8 max-w-[420px]">
            This part of the page hit an unexpected error. You can try again, or
            head back to the homepage.
          </p>
          <div className="flex gap-4">
            <button
              onClick={this.handleReset}
              className="py-3 px-6 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
            >
              Try Again
            </button>
            <a
              href="/"
              className="py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
