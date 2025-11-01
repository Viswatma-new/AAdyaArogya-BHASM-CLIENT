import React from "react";
import styled from "@emotion/styled";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import PropTypes from "prop-types";

const menuConfig = {
  reception: [
    "Dashboard","New Registration","Admit Patient","Bed Management","Appointments","Insurance Requests","Settings"
  ],
  doctor: [
    "Today’s Appointments","Patients","Past Reports","Prescriptions","Orders","Home"
  ],
  nurse: [
    "Admitted Patients","Rounds","Tasks","Medication Admin","Logs"
  ],
  pharmacy: [
    "Pending Prescriptions","Stock","Requests","Returns","Reports"
  ],
  insurance: [
    "Pending Claims","Approved","Rejected","Policies","Reports"
  ],
  admin: ["Dashboard","Users","Hospitals","Logs","Reports","Settings"],
};

function Sidebar({ user, active, setActive, onLogout }) {
  const menu = menuConfig[user.role] || [];

  return (
    <Side>
      <Profile>
        <FaUserCircle size={38} />
        <div>
          <strong>{user.name}</strong>
          <RoleText>{user.role.charAt(0).toUpperCase()+user.role.slice(1)}</RoleText>
        </div>
      </Profile>
      <Nav>
        {menu.map(option =>
          <NavButton
            key={option}
            active={option === active}
            onClick={() => setActive(option)}
          >
            {option}
          </NavButton>
        )}
      </Nav>
      <NavButtonLogout onClick={onLogout}>
        <FaSignOutAlt /> Logout
      </NavButtonLogout>
      <SideBottom>
        <span>AdyaArogya · Bhasm</span>
        <a href="#">Help</a>
      </SideBottom>
    </Side>
  );
}

Sidebar.propTypes = {
  user: PropTypes.object, active: PropTypes.string, setActive: PropTypes.func, onLogout: PropTypes.func
};
export default Sidebar;

// Styles
const Side = styled.aside`
  width:265px; background:${({theme})=>theme.colors.sidebar}; color:${({theme})=>theme.colors.sidebarText};
  display:flex; flex-direction:column; min-height:100vh; box-shadow: 2px 0 16px #0a183244;
`;
const Profile = styled.div`
  padding:2em 1.3em 1em 1.3em; display:flex; align-items:center; gap:.9em; border-bottom:1px solid #294276;
  strong { font-size:1.19em; }
`;
const RoleText = styled.div`
  font-size:.96em; color:#dce3f1;
`;
const Nav = styled.nav`
  display:flex; flex-direction:column; gap:.5em; margin:2em 0 0 0;
  flex:1;
`;
const NavButton = styled.button`
  background: ${({active,theme})=>active?theme.colors.accent:"none"};
  color: ${({active,theme})=>active?theme.colors.sidebarText:"#dde3fb"};
  font-size:1.03em; font-weight:${({active})=>active?600:500};
  border:none; padding:.79em 2em; text-align:left; cursor:pointer; border-radius:6.5px;
  margin-right:.9em;
  display:flex; gap:.55em; align-items:center; outline:none;
  transition:.18s background;
  &:hover { background:${({theme})=>theme.colors.accent+"cc"}; }
`;

const NavButtonLogout = styled(NavButton)`
  background: none;
  color: ${({theme})=>theme.colors.danger};
  margin: 0 0 .7em 0;
  font-weight:600;
  &:hover {
    background: #ffeded;
    color: #b41717;
  }
`;

const SideBottom = styled.div`
  padding: 1em 1.6em; border-top:1px solid #294276;
  display:flex; flex-direction:column; font-size:.97em; gap:.2em;
  a { color:#dbe5ff; text-decoration:none; font-size:.98em; }
`;
