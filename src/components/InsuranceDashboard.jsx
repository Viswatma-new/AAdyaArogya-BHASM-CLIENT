import React, { useState } from "react";
import styled from "@emotion/styled";
import { Tabs, Tab } from "./Tabs";
import { FaFileMedical, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const claims = [
  { id: "CL2023", patient: "Amit Singh", services: "Admit, Surgery", status: "Pending", amount: 30000 },
  { id: "CL2024", patient: "Sunita Rao", services: "Lab, OPD", status: "Approved", amount: 9800 },
];

export default function InsuranceDashboard() {
  const [tab, setTab] = useState("pending");
  const cur = claims[0];

  return (
    <DashWrap>
      <StatsRow>
        <StatCard>
          <FaFileMedical/> <span>Pending Claims</span>
          <strong>{claims.filter(c=>c.status==="Pending").length}</strong>
        </StatCard>
        <StatCard>
          <FaCheckCircle /> <span>Approved</span>
          <strong>{claims.filter(c=>c.status==="Approved").length}</strong>
        </StatCard>
        <StatCard>
          <FaTimesCircle /> <span>Rejected</span>
          <strong>{claims.filter(c=>c.status==="Rejected").length}</strong>
        </StatCard>
      </StatsRow>
      <Grid>
        <Column>
          <Tabs value={tab} onChange={setTab}>
            <Tab label="Pending" value="pending">
              <Table>
                <thead>
                  <tr>
                    <th>Claim#</th><th>Patient</th><th>Services</th><th>Status</th><th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.filter(c=>c.status==="Pending").map(cl=>(
                    <tr key={cl.id}>
                      <td>{cl.id}</td>
                      <td>{cl.patient}</td>
                      <td>{cl.services}</td>
                      <td>
                        <Badge $status={cl.status}>{cl.status}</Badge>
                      </td>
                      <td>₹{cl.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Tab>
            <Tab label="Approved" value="approved">
              <Table>
                <thead>
                  <tr>
                    <th>Claim#</th><th>Patient</th><th>Services</th><th>Status</th><th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.filter(c=>c.status==="Approved").map(cl=>(
                    <tr key={cl.id}>
                      <td>{cl.id}</td>
                      <td>{cl.patient}</td>
                      <td>{cl.services}</td>
                      <td>
                        <Badge $status={cl.status}>{cl.status}</Badge>
                      </td>
                      <td>₹{cl.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Tab>
            <Tab label="Rejected" value="rejected">
              <div>Rejected claims will be shown here.</div>
            </Tab>
            <Tab label="Reports" value="reports">
              <div>Insurance audit/reports panel.</div>
            </Tab>
          </Tabs>
        </Column>
        <Panel>
          <h4>Claim Details</h4>
          {cur? (
            <Detail>
              <div><strong>Patient:</strong> {cur.patient}</div>
              <div><strong>Services:</strong> {cur.services}</div>
              <div><strong>Status:</strong> <Badge $status={cur.status}>{cur.status}</Badge></div>
              <div><strong>Amount:</strong> ₹{cur.amount}</div>
              <div>Attachments: <a href="#">View Documents</a></div>
              <div>Approve / Reject actions panel here</div>
            </Detail>
          ): <span>Select a claim</span>}
        </Panel>
      </Grid>
    </DashWrap>
  );
}

const DashWrap = styled.div`
  padding:2em 2.6em 2.4em 2.3em;display:flex;flex-direction:column;
`;
const StatsRow = styled.div`display:flex;gap:2.5em;margin-bottom:2.5em;`;
const StatCard = styled.div`
  background:${({theme})=>theme.colors.surface};border-radius:11px;box-shadow:${({theme})=>theme.shadow};
  padding:1.25em 2.5em;min-width:165px;color:${({theme})=>theme.colors.primary};
  display:flex;flex-direction:column;align-items:center;font-size:1.12em;gap:.39em;
  svg{font-size:1.45em;}
  strong{font-size:1.34em;color:#1b2950;margin:2px 0;}
`;
const Grid = styled.div`display:flex;gap:2.5em;`;
const Column = styled.div`width:340px;`;
const Panel = styled.div`background:#fff;border-radius:13px;box-shadow:0 2px 10px #e8eefb77;flex:1; min-width:340px;max-width:540px; padding:1.6em 2em; display:flex;flex-direction:column;`;
const Table = styled.table`width:100%;border-collapse:collapse; th,td{padding:.66em 1em;border-bottom:1px solid #edf1f6;}th{text-align:left;}`;
const Badge = styled.span`
  background:${({$status})=>$status==="Pending"?"#e54b4b22":$status==="Approved"?"#4fa94844":"#e54b4b12"};
  color:${({$status})=>$status==="Pending"?"#e54b4b":$status==="Approved"?"#187928":"#e54b4b"};
  border-radius:5px;font-weight:600;padding:.25em .8em;
`;
const Detail = styled.div`display:flex;flex-direction:column;gap:.8em;font-size:1.09em;padding-top:.3em;`;
