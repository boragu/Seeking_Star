import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "./Button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error in component tree:", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <main
          id="main-content"
          className="grid min-h-[100dvh] place-items-center bg-ink px-6 py-16 text-center text-cream"
        >
          <div className="max-w-md">
            <h1 className="font-display text-2xl font-bold text-cream">
              화면을 불러오는 중 문제가 발생했습니다
            </h1>
            <p className="mt-3 text-sm leading-6 text-cream/70">
              일시적인 연결 오류일 수 있습니다. 새로고침해 다시 시도해 주세요.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button onClick={this.handleReload} variant="night">
                페이지 새로고침
              </Button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
