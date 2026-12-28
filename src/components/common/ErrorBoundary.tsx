import { Component, type ReactNode } from 'react'
import { ErrorState } from '@/components/common/ErrorState'

interface Props {
  children: ReactNode
  resetKey: string
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidUpdate(previous: Props) {
    if (this.state.hasError && previous.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <ErrorState
        message="Something went wrong on this page."
        onRetry={() => window.location.reload()}
      />
    )
  }
}
