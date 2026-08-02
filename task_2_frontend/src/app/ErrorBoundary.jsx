import { Component } from "react";
import ErrorPage from "../pages/ErrorPage";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Hook up to an error-reporting service here if needed.
    console.error("Uncaught error:", error, info);
  }

  render() {
    if (this.state.error) {
      return <ErrorPage error={this.state.error} resetError={() => this.setState({ error: null })} />;
    }
    return this.props.children;
  }
}
