import React, { useState } from "react";
import styled from "@emotion/styled";
import { Tabs, Tab } from "./Tabs";
import { FaUserCog, FaHospital, FaClipboardCheck, FaFileSignature } from "react-icons/fa";

const users = [
  { id: "u1", name: "Amit Singh", role: "doctor", email: "amit.s@hospital.com" },
  { id: "u2", name: "Sunita Rao", role: "reception", email: "sunita.r@hospital.com" },
];
const hospitals = [
  { id: "h1", name: "JJ Memorial", city: "Mumbai", beds: 250 },
  { id: "h2", name: "Adya Clinic", city: "Surat", beds: 50 },
];
const logs = [
  { ts: "2025-11-01 10:21", user: "Amit Singh", action: "view_patient", target: "UMI20250101" },
  { ts: "2025-11-01 10:22", user: "Sunita Rao", action: "admit_patient", target: "UMI20250123" },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState("users");

  return (
    <DashWrap>
      <StatsRow>
        <StatCard>
          <FaUserCog/> <span>Total Users</span>
          <strong>{users.length}</strong>
        </StatCard>
        <StatCard>
          <FaHospital/> <span>Hospitals</span>
          <strong>{hospitals.length}</strong>
        </StatCard>
        <StatCard>
          <FaClipboardCheck/> <span>Audit Logs</span>
          <strong>{logs.length}</strong>
        </StatCard>
      </StatsRow>
      <Tabs value={tab} onChange={setTab}>
        <Tab label="Users" value="users">
          <Table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td><Badge $role={u.role}>{u.role}</Badge></td>
                  <td>{u.email}</td>
                  <td>
                    <ActionBtn>Edit</ActionBtn>
                    <ActionBtn danger>Delete</ActionBtn>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <AddBtn>Add User</AddBtn>
        </Tab>
        <Tab label="Hospitals" value="hospitals">
          <Table>
            <thead>
              <tr>
                <th>Name</th>
                <th>City</th>
                <th>Beds</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {hospitals.map(h=>(
                <tr key={h.id}>
                  <td>{h.name}</td>
                  <td>{h.city}</td>
                  <td>{h.beds}</td>
                  <td>
                    <ActionBtn>Edit</ActionBtn>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <AddBtn>Add Hospital</AddBtn>
        </Tab>
        <Tab label="Audit Logs" value="logs">
          <Table>
            <thead>
              <tr>
                <th>Time</th>
                <th>User</th>
                <th>Action</th>
                <th>Target</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(l=>(
                <tr key={l.ts+l.target}>
                  <td>{l.ts}</td>
                  <td>{l.user}</td>
                  <td>{l.action}</td>
                  <td>{l.target}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>
        <Tab label="Reports" value="reports">
          <ReportPanel>
            <FaFileSignature size={28} style={{color:"#1373A9"}}/>
            <div>Generate/download user/hospital reports, analytics here.</div>
          </ReportPanel>
        </Tab>
        <Tab label="Settings" value="settings">
          <div>System settings panel (RBAC, version, password policy, etc).</div>
        </Tab>
      </Tabs>
    </DashWrap>
  );
}

const DashWrap = styled.div`
  padding:2em 2.6em 2.4em 2.3em;display:flex;flex-direction:column;height:100%;
`;
const StatsRow = styled.div`display:flex;gap:2.5em;margin-bottom:2.5em;`;
const StatCard = styled.div`
  background:${({theme})=>theme.colors.surface};border-radius:11px;box-shadow:${({theme})=>theme.shadow};
  padding:1.25em 2.5em;min-width:165px;color:${({theme})=>theme.colors.primary};
  display:flex;flex-direction:column;align-items:center;font-size:1.12em;gap:.39em;
  svg{font-size:1.45em;}
  strong{font-size:1.34em;color:#1b2950;margin:2px 0;}
`;
const Table = styled.table`width:100%;border-collapse:collapse; th,td{padding:.66em 1em;border-bottom:1px solid #edf1f6;}th{text-align:left;}`;
const Badge = styled.span`
  background:${({$role}) => $role==="admin"?"#1373A933":"#d4e0f7"};
  color:${({$role}) => $role==="admin"?"#1373A9":"#14387e"};
  border-radius:5px;font-weight:600;padding:.13em .7em;font-size:.98em;text-transform:capitalize;
`;
const ActionBtn = styled.button`
  background: ${({danger,theme})=>danger?theme.colors.danger:theme.colors.accent};
  color:#fff;border:none;border-radius:5px;font-weight:500;padding:.4em .9em;font-size:1em;cursor:pointer;margin-right:.7em;
  &:hover {opacity:.85;}
`;
const AddBtn = styled.button`
  background:${({theme})=>theme.colors.primary}; color:#fff;border:none;border-radius:5px;font-weight:500;padding:.5em 1.3em;font-size:1.07em;cursor:pointer;margin-top:1em;
  display:inline-block;
  &:hover {background:${({theme})=>theme.colors.accent};}
`;
const ReportPanel = styled.div`
  background:#f7fafe; padding:2em 2.2em; border-radius:11px; display:flex;align-items:center;gap:.9em;
  font-size:1.16em;
`;
