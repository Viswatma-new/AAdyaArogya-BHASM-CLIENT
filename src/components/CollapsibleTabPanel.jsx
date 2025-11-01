import React, { useState } from "react";
import styled from "@emotion/styled";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import PropTypes from "prop-types";

export default function CollapsibleTabPanel({ label, children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Panel collapsed={collapsed}>
      <Head>
        <span>{label}</span>
        <ToggleBtn onClick={() => setCollapsed(c => !c)} aria-label={collapsed ? "Expand" : "Collapse"}>
          {collapsed ? <FaChevronDown /> : <FaChevronUp />}
        </ToggleBtn>
      </Head>
      {!collapsed && <Content>{children}</Content>}
    </Panel>
  );
}
CollapsibleTabPanel.propTypes = { label: PropTypes.string.isRequired, children: PropTypes.node };

const Panel = styled.div`
  background:#fff; border-radius:13px; box-shadow:0 2px 10px #e8eefb77;
  margin-bottom:1.1em;
  min-width:320px; max-width:520px;
  padding: ${({collapsed}) => collapsed ? "0.7em 1em" : "1.6em 2em"};
  display: flex; flex-direction: column;
  transition: padding .19s;
`;

const Head = styled.div`
  display: flex; justify-content: space-between; align-items:center;
  font-size: 1.14em; font-weight:600; color: #14387e;
  padding-bottom: .6em;
`;

const ToggleBtn = styled.button`
  border:none; background:none; cursor:pointer; font-size:1.22em;
  color:#1373A9; padding:0 .4em;
  &:hover { color:#214081;}
`;

const Content = styled.div`
  display: flex; flex-direction:column; gap:.6em; font-size:1.07em;
`;
