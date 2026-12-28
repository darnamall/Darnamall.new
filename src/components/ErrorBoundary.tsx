import { Component, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#022B21] p-6 text-center text-white">
          <div className="max-w-md rounded-2xl border border-[#C9A24B]/40 bg-[#044636] p-8">
            <h1 className="font-display text-2xl font-extrabold text-[#F2DF9F]">DARNA MALL</h1>
            <p className="mt-3 text-sm text-[#D6E6E0]">
              Une erreur inattendue est survenue. Veuillez recharger la page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-[#C9A24B] px-6 py-2.5 text-sm font-bold text-[#0E1E19]"
            >
              Recharger
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
