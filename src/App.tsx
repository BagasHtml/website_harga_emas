import React from "react";
import { Dashboard } from "./pages/Dashboard";

interface EBProps {
  children: React.ReactNode;
}
interface EBState {
  error: Error | null;
}

class ErrorBoundary extends React.Component<EBProps, EBState> {
  constructor(props: EBProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): EBState {
    return { error };
  }

  override render() {
    if (this.state.error) {
      return (
        <div
          style={{
            padding: 24,
            color: "#b91c1c",
            background: "#fee2e2",
            minHeight: "100vh",
            fontFamily: "Roboto, sans-serif",
          }}
        >
          <h2 style={{ fontSize: 20, fontWeight: 600 }}>💥 Terjadi kesalahan</h2>
          <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>
            {this.state.error.message}
          </pre>
          <p style={{ marginTop: 12, color: "#7f1d1d" }}>
            Buka DevTools Console (F12) untuk detail.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => (
  <ErrorBoundary>
    <Dashboard />
  </ErrorBoundary>
);

export default App;