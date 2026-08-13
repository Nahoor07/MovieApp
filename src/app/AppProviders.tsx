import React from 'react';
import {QueryClientProvider} from '@tanstack/react-query';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {queryClient} from '@services/api';
import {ErrorBoundary} from './ErrorBoundary';

type Props = {children: React.ReactNode};

/** Every app-wide provider lives here so App.tsx stays declarative. */
export const AppProviders: React.FC<Props> = ({children}) => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>{children}</SafeAreaProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);
