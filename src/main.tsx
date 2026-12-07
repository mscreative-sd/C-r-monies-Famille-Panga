import {Component, type ErrorInfo, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{children: ReactNode}, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false, message: ''};

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {hasError: true, message: error.message || 'Erreur inattendue'};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFCF5] px-6 text-center text-[#2A0A12]">
          <h1 className="font-display text-3xl font-semibold text-[#A00024]">
            Programme des Cérémonies — Famille Panga
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#4E222C]">
            Une erreur est survenue lors du chargement de la page. Veuillez actualiser votre navigateur.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-sm border border-[#D4A843] bg-[#A00024] px-6 py-3 text-xs font-semibold tracking-widest uppercase text-[#FFFCF5]"
          >
            Actualiser la page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
