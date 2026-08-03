import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

/**
 * Catches render-time errors in the component tree below it and shows
 * a graceful fallback instead of a blank white screen.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-md w-full text-center space-y-4 animate-fade-in">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-panel border border-border flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-accent-to" />
            </div>
            <h1 className="text-xl font-display font-semibold">Something broke on our end</h1>
            <p className="text-sm text-surface-50/60">
              The interface hit an unexpected error. Reloading usually fixes it.
            </p>
            <button
              onClick={this.handleReset}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-accent-gradient px-5 py-2.5 text-sm font-medium shadow-glow hover:opacity-90 transition-opacity"
            >
              Reload app
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
