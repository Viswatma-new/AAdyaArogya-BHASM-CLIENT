import React, { useState } from "react";
import styled from "@emotion/styled";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MainPanel from "./MainPanel";
import PropTypes from "prop-types";

function Layout({ user, onLogout }) {
  const [currentSection, setCurrentSection] = useState("Dashboard");

  return (
     <Shell>
      <Sidebar user={user} active={currentSection} setActive={setCurrentSection} onLogout={onLogout} />
      <MainArea>
        <Topbar user={user} />
        <MainPanel role={user.role} section={currentSection} user={user} />
      </MainArea>
    </Shell>
  );
}
Layout.propTypes = {
  user: PropTypes.object.isRequired, onLogout: PropTypes.func.isRequired
};

export default Layout;

// Styled
const Shell = styled.div`
  height:100vh; width:100vw; display:flex; background:${({theme})=>theme.colors.bg};
`;
const MainArea = styled.div`
  flex:1; display:flex; flex-direction:column; overflow:auto;
`;
