import React from "react";
import styled from "@emotion/styled";
import { FaClipboardList, FaUser } from "react-icons/fa";

const logs = [
  { date: "2025-11-01", time: "09:08", nurse: "Rekha Patel", action: "Vitals updated for B101" },
  { date: "2025-11-01", time: "10:12", nurse: "Rekha Patel", action: "IV fluids changed for B102" },
  { date: "2025-11-01", time: "11:01", nurse: "Yash Sharma", action: "Medication (insulin) missed for Sunita Rao" },
];

export default function NurseLogs() {
  return (
    <PageWrap>
      <h2><FaClipboardList /> Care Logs</h2>
      <LogTable>
        <thead>
          <tr>
            <th>Date</th><th>Time</th><th>Nurse</th><th>Event/Action</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((l,i) => (
            <tr key={i}>
              <td>{l.date}</td>
              <td>{l.time}</td>
              <td><FaUser style={{marginRight:".38em", color:"#1373A9"}}/>{l.nurse}</td>
              <td>{l.action}</td>
            </tr>
          ))}
        </tbody>
      </LogTable>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const LogTable = styled.table`width:100%; border-collapse:collapse; th,td{padding:.7em 1em; border-bottom:1px solid #e8eefb; font-size:1em;} th{color:#3c537b;}`;
