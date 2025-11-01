import React, { useState } from "react";
import styled from "@emotion/styled";
import CollapsibleTabPanel from "./CollapsibleTabPanel";
import { Tabs, Tab } from "./Tabs";
import { FaUserCheck, FaBed, FaQrcode } from "react-icons/fa";

const patientInfo = {
  name: "Amit Singh", umiId: "UMI20250101", dob: "1984-04-10",
  gender: "Male", insurance: { providerId: "StarHealth", policyNumber: "XJHS8480" }
};
const queue = [
  { token: 8, name: "Amit", reason: "OPD", priority: "High", status: "Waiting" },
  { token: 9, name: "Sunita", reason: "Insurance", priority: "Low", status: "With Doctor" }
];

export default function ReceptionDashboard() {
  const [tab, setTab] = useState("summary");

  return (
    <DashWrap>
      <StatsRow>
        <StatCard>
          <FaUserCheck /> <span>Registrations</span>
          <strong>38</strong>
        </StatCard>
        <StatCard>
          <FaBed /> <span>Admitted Patients</span>
          <strong>13</strong>
        </StatCard>
        <StatCard>
          <FaQrcode /> <span>Pending Insurance</span>
          <strong>5</strong>
        </StatCard>
      </StatsRow>
      <DashMain>
        <QueueList>
          <h4>Queue</h4>
          {queue.map(q => (
            <div className="queue-item" key={q.token}>
              <span>{q.token}</span>
              <span>{q.name}</span>
              <span>{q.reason}</span>
              <span>{q.priority}</span>
              <span>{q.status}</span>
            </div>
          ))}
        </QueueList>
        <PatientPanel>
          <Tabs value={tab} onChange={setTab}>
            <Tab label="Summary" value="summary">
              <CollapsibleTabPanel label="Summary">
                <div><strong>Name:</strong> {patientInfo.name}</div>
                <div><strong>UMI:</strong> {patientInfo.umiId}</div>
                <div><strong>DOB:</strong> {patientInfo.dob}</div>
                <div><strong>Gender:</strong> {patientInfo.gender}</div>
                <div><strong>Insurance:</strong> {patientInfo.insurance.providerId} ({patientInfo.insurance.policyNumber})</div>
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Registration" value="registration">
              <CollapsibleTabPanel label="Registration">
                Registration form & UMI info.
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Admit" value="admit">
              <CollapsibleTabPanel label="Admit">
                Assign bed/ward, approve admit.
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Insurance" value="insurance">
              <CollapsibleTabPanel label="Insurance">
                Submit insurance, upload bills/documents.
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Documents" value="docs">
              <CollapsibleTabPanel label="Documents">
                File upload and view.
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Activity" value="audit">
              <CollapsibleTabPanel label="Activity">
                Audit history/status.
              </CollapsibleTabPanel>
            </Tab>
          </Tabs>
        </PatientPanel>
      </DashMain>
    </DashWrap>
  );
}

const DashWrap = styled.div`padding:2em 2.6em 2.4em 2.3em;display:flex;flex-direction:column;`;
const StatsRow = styled.div`display:flex;gap:2.5em;margin-bottom:2.5em;`;
const StatCard = styled.div`
  background:#fff; border-radius:11px; box-shadow:0 2px 12px #e8eefb77;
  padding:1.25em 2.5em; min-width:165px; color:#14387e;
  display:flex;flex-direction:column;align-items:center;font-size:1.12em;gap:.39em;
  svg{font-size:1.45em;} strong{font-size:1.34em;color:#1b2950;}
`;
const DashMain = styled.div`display:flex;flex:1;gap:2.5em;`;
const QueueList = styled.div`
  background:#fff; border-radius:8px; padding:12px; width:320px;box-shadow:0 1px 4px #ddd;
  .queue-item { display:flex; gap:12px; border-bottom:1px solid #eee; padding:6px 0;}
`;
const PatientPanel = styled.div`
  background:#fff; border-radius:8px; padding:12px; flex:1;box-shadow:0 1px 4px #ddd;
  min-width:320px; max-width:540px;
`;
