import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';

import 'bulma/css/bulma.min.css';
import './assets/fontawesome-pro/css/all.min.css';

import Header from './components/Header';
import Message from './components/Message';
import routes from './routes';
import './assets/css/base-container.css';
import './assets/css/base-flex.css';
import './assets/css/base-margin.css';
import './assets/css/base-padding.css';
import './assets/css/base-style.css';
import './assets/css/base-table.css';
import './assets/css/modifier-bulma.css';
import './assets/css/modifier-fontawesome.css';
import { LoginProvider } from './context/LoginContext';
import { getCookie } from './components/_prototype';
import Login from './views/Login';
import SideBar from './components/Sidebar';

function App() {
  const loginState = getCookie('login-state');

  if (parseInt(loginState, 10) !== 1 && parseInt(loginState, 10) !== 2)
    return <Login />;

  return (
    <LoginProvider value={loginState}>
      <BrowserRouter>
        <>
          <Header routesProps={routes} />
          <div className="section">
            <div className="container columns">
              <SideBar routesProps={routes} />
              <Message />
              <div className='column'>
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
          </div>
        </>
      </BrowserRouter>
    </LoginProvider>
  );
}

export default App;
