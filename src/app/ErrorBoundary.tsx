import React from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import {ErrorState} from '@shared/components';
import {colors} from '@theme';

type Props = {children: React.ReactNode};
type State = {error: Error | null};

/** Last-resort guard so a render crash shows a retry screen, not a white app. */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = {error: null};

  static getDerivedStateFromError(error: Error): State {
    return {error};
  }

  componentDidCatch(error: Error) {
    // Replace with your crash reporter (Sentry, Crashlytics, ...).
    console.error('[ErrorBoundary]', error);
  }

  private reset = () => this.setState({error: null});

  render() {
    const {error} = this.state;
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
  container: {flex: 1, backgroundColor: colors.background},
});
