import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';

import 'bulma/css/bulma.min.css';

import Header from './components/Header';
import routes from './routes';

import './styles/base-flex.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <div className="container is-fluid">
          <Switch>
            {routes.map(item => (
              <Route
                key={item.url}
                path={item.url}
                exact
                component={item.component}
              />
            ))}
          </Switch>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
