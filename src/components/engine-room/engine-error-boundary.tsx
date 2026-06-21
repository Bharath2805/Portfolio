"use client";

import type { ErrorInfo, ReactNode } from "react";
import { Component } from "react";
import { FastHome } from "@/components/fast-home";
import { usePortfolioStore } from "@/store/portfolio-store";

type Props = { children: ReactNode };
type State = { failed: boolean };

export class EngineErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Engine room rendering failed.", error, info);
    usePortfolioStore.getState().setMode("fast");
  }

  render() {
    if (this.state.failed) {
      return <FastHome />;
    }

    return this.props.children;
  }
}
