import { Component } from 'react';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <EmptyState
        art="error"
        title="화면을 그리다가 오류가 났어요"
        className="flex-1 justify-center"
        action={
          <Button variant="outline" onClick={() => window.location.reload()}>
            새로고침
          </Button>
        }
      >
        같은 오류가 계속되면 잠시 후 다시 들어와 주세요.
      </EmptyState>
    );
  }
}
