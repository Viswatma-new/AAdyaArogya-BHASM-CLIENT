import React from "react";
import styled from "@emotion/styled";
import { FaBell, FaSearch } from "react-icons/fa";
import PropTypes from "prop-types";

function Topbar({ user }) {
  return (
    <Header>
      <Center>
        <h2>JJ Memorial Hospital</h2>
        <SearchBar>
          <FaSearch/>
          <input type="text" placeholder="Patient name / UMI ID" />
        </SearchBar>
      </Center>
      <div>
        <Notifs><FaBell/></Notifs>
      </div>
    </Header>
  );
}
Topbar.propTypes = { user: PropTypes.object }
export default Topbar;

const Header = styled.header`
  background:#fff; padding:1.4em 2.5em 1em 2.5em; display:flex; align-items:center; 
  border-bottom:1px solid #e7eff9; justify-content:space-between; position:sticky; top:0; z-index:20;
`;
const Center = styled.div`
  display:flex; gap:2.5em; align-items:center;
  h2 { margin:0;color:#14387e;font-size:1.35em;}
`;
const SearchBar = styled.label`
  background:#f3f6fb; border-radius:8px; padding:.55em 1.1em; display:flex; align-items:center; gap:.7em;
  box-shadow:0 1.5px 6px #dde6f977;
  input { border:none; background:transparent; outline:none; font-size:1.06em; min-width:210px;}
  svg { color:#bbb;}
`;
const Notifs = styled.div`
  background:#f7fafe; border-radius:50%; padding:.6em; color:#1373A9;
  font-size:1.21em; cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
  box-shadow: 0 2px 12px #d5e2ee66;
`;
