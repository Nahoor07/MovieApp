import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { ErrorState } from '@shared/components';
import { colors } from '@theme';

type Props = { children: React.ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error('[ErrorBoundary]', error);
  }

  private reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) {
      return this.props.children;
    }

    return (
      <SafeAreaView style={styles.container}>
        <ErrorState
          title="The app hit an unexpected error"
          message={error.message}
          onRetry={this.reset}
        />
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
