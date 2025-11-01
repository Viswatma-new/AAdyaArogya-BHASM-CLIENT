import React from "react";
import PropTypes from "prop-types";
import styled from "@emotion/styled";

export function Tabs({ value, onChange, children }) {
  const activeIdx = React.Children.toArray(children).findIndex(child=>child.props.value===value);
  return (
    <TabWrap>
      <TabList>
        {React.Children.map(children, (child, idx) =>
          <TabBtn
            key={child.props.value}
            active={child.props.value===value}
            onClick={()=>onChange(child.props.value)}
          >{child.props.label}</TabBtn>
        )}
      </TabList>
      <div style={{marginTop:"1.3em"}}>{React.Children.toArray(children)[activeIdx]}</div>
    </TabWrap>
  );
}
Tabs.propTypes = {
  value: PropTypes.string.isRequired, onChange: PropTypes.func, children: PropTypes.node
};
export function Tab({children}) { return <>{children}</>; }
Tab.propTypes = { label: PropTypes.string, value: PropTypes.string, children: PropTypes.node }
const TabWrap = styled.div``;
const TabList = styled.div`
  display:flex; gap:1.2em; border-bottom:1.7px solid #dee3f3;
  margin-bottom:.3em;
`;
const TabBtn = styled.button`
  background:none; border:none; cursor:pointer; font-weight:600;
  font-size:1.08em; color:${({active,theme}) => active?theme.colors.accent:"#888"};
  border-bottom:2.5px solid ${({active,theme})=>active?theme.colors.accent:"transparent"};
  padding:.15em 0 .5em 0; outline:none; transition:.12s border;
`;
