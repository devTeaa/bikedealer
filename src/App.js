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
import { LoginProvider } from './context/LoginContext';
import { getCookie } from './components/_prototype';
import Login from './views/Login';

function App() {
  const loginState = getCookie('login-state');

  if (parseInt(loginState, 10) !== 1) return <Login />;

  return (
    <LoginProvider value={loginState}>
      <BrowserRouter>
        <div className="App">
          <Header routesProps={routes} />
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
    </LoginProvider>
  );
}

export default App;
