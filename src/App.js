import './App.css';
import {QueryClientProvider, QueryClient} from "@tanstack/react-query"
import { Provider } from 'react-redux';

import { Home } from './pages/Home';
import { useEffect } from 'react';
import { store } from './store.ts';
const client = new QueryClient();

function App() {
  useEffect(() => {
    document.title = "I Need More of This"

  }, [])

  return (
    <div className="App">
      <QueryClientProvider client={client}>
        <Provider store={store}>
         <Home/>
        </Provider>
      </QueryClientProvider>
    </div>
  );
}

export default App;
