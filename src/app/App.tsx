import React from 'react';
import {AppProviders} from './AppProviders';
import {RootNavigator} from '@navigation/RootNavigator';

const App: React.FC = () => (
  <AppProviders>
    <RootNavigator />
  </AppProviders>
);

export default App;
