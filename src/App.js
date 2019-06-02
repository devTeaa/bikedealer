import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';

import 'bulma/css/bulma.min.css';
import '@fortawesome/fontawesome-free/css/all.css';

import Header from './components/Header';
import Message from './components/Message';
import routes from './routes';

import './assets/css/base-flex.css';
import './assets/css/base-margin.css';
import './assets/css/base-style.css';
import './assets/css/modifier-bulma.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Message />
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
