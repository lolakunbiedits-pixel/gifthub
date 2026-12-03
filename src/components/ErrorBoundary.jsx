import { Component } from 'react'

// If a device cannot run 3D, show nothing instead of breaking the page
export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}
