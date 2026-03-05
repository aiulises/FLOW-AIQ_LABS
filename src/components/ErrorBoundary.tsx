import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    
    // Report to backend for "self-healing" tracking
    fetch("/api/report-bug", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        error: error.toString(),
        context: errorInfo.componentStack
      })
    }).catch(err => console.error("Failed to report error to backend", err));
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-bg p-6 text-center">
          <div className="max-w-md">
            <h2 className="text-2xl font-display font-bold mb-4">Ups! Noget gik galt.</h2>
            <p className="text-accent/60 mb-8">
              Systemet har registreret fejlen og arbejder på at løse den. Prøv at genindlæse siden.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-surface-light text-bg px-6 py-3 rounded-md font-bold hover:bg-accent transition-all"
            >
              Genindlæs side
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
