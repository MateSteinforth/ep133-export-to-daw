import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'jotai';
import { DndProvider } from 'react-dnd/dist/core/DndProvider';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Route, Router, Switch } from 'wouter-preact';
import Faq from '~/routes/faq/Faq';
import Home from '~/routes/home/Home';
import DeviceProvider from './components/DeviceProvider';
import ErrorBoundary from './components/ErrorBoundary';
import ErrorFallback from './components/ErrorFallback';
import Layout from './components/Layout';
import Page404 from './components/Page404';
import { BASE_URL } from './lib/constants';
import queryClient from './lib/queryClient';
import { store } from './lib/store';

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Layout>
            <DeviceProvider>
              <Router base={BASE_URL.replace(/\/$/, '')}>
                <Switch>
                  <Route path="/">
                    <DndProvider backend={HTML5Backend}>
                      <Home />
                    </DndProvider>
                  </Route>
                  <Route path="/faq">
                    <Faq />
                  </Route>
                  <Route component={Page404} />
                </Switch>
              </Router>
            </DeviceProvider>
          </Layout>
        </QueryClientProvider>
      </Provider>
    </ErrorBoundary>
  );
}

export default App;
