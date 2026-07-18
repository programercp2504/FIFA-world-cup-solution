import React from 'react';

interface State { hasError: boolean }

export class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application error', { message: error.message, componentStack: info.componentStack });
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-[#07111F] p-6 text-center text-slate-100">
          <section className="max-w-md rounded-xl border border-red-500/30 bg-[#111F33] p-6">
            <h1 className="text-lg font-bold">Control center temporarily unavailable</h1>
            <p className="mt-2 text-sm text-slate-400">Reload the page. Operational data remains protected.</p>
            <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded bg-sky-500 px-4 py-2 font-bold text-slate-950">Reload</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
