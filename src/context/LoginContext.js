import React from 'react';

const LoginContext = React.createContext(0);

const LoginProvider = LoginContext.Provider;
const LoginConsumer = LoginContext.Consumer;

export default LoginContext;
export { LoginProvider, LoginConsumer };
