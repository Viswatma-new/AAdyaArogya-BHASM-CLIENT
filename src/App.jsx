import React, { useState } from "react";
import { ThemeProvider, Global, css } from "@emotion/react";
import theme from "../src/theme";
import LoginPage from "./pages/LoginPage";
import Layout from "./components/Layout";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <ThemeProvider theme={theme}>
      <Global styles={globalStyles} />
      {user ? (
        <Layout user={user} onLogout={() => setUser(null)} />
      ) : (
        <LoginPage onLogin={setUser} />
      )}
    </ThemeProvider>
  );
}

const globalStyles = (theme) => css`
  html, body, #root {
    min-height: 100vh; background: ${theme.colors.bg}; margin:0; font-family: 'Inter', sans-serif; color:#222;
  }
`;
