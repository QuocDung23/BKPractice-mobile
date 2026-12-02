import { Component, type ReactNode } from "react";

type CodeHighlighterFallbackProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type CodeHighlighterFallbackState = {
  failed: boolean;
};

export class CodeHighlighterFallback extends Component<
  CodeHighlighterFallbackProps,
  CodeHighlighterFallbackState
> {
  state: CodeHighlighterFallbackState = { failed: false };

  static getDerivedStateFromError(): CodeHighlighterFallbackState {
    return { failed: true };
  }

  render(): ReactNode {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
