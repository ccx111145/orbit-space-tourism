import React from 'react';
import { motion } from 'framer-motion';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React ErrorBoundary caught:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-deep-space flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg"
          >
            <div className="mb-6">
              <span className="text-6xl">🛸</span>
            </div>
            <h1 className="font-orbitron text-3xl text-stellar-gold mb-4">系统错误</h1>
            <p className="text-white/60 mb-2">很抱歉，页面遇到了一些问题</p>
            {this.state.error && (
              <p className="text-red-400/60 text-sm font-mono mb-6 p-3 bg-white/5 rounded">
                {this.state.error.toString()}
              </p>
            )}
            <div className="flex gap-4 justify-center">
              <button
                onClick={this.handleReset}
                className="px-6 py-3 bg-stellar-gold/20 border border-stellar-gold/40 text-stellar-gold font-orbitron text-sm rounded-lg hover:bg-stellar-gold/30 transition-all"
              >
                重试
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="px-6 py-3 bg-white/10 border border-white/20 text-white font-orbitron text-sm rounded-lg hover:bg-white/20 transition-all"
              >
                返回首页
              </button>
            </div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;