import React from "react";
import styled from "@emotion/styled";
import { FaRegClock, FaBed } from "react-icons/fa";

const rounds = [
  { bedId: "B101", patient: "Amit Singh", time: "08:20", done: true },
  { bedId: "B102", patient: "Sunita Rao", time: "08:30", done: false },
  { bedId: "B103", patient: "Ashok Mehta", time: "08:45", done: false },
];

export default function NurseRounds() {
  return (
    <PageWrap>
      <h2><FaRegClock /> Morning Rounds</h2>
      <RoundsTable>
        <thead>
          <tr>
            <th>Bed</th><th>Patient</th><th>Time</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rounds.map(r => (
            <tr key={r.bedId}>
              <td><FaBed style={{marginRight:".4em"}}/>{r.bedId}</td>
              <td>{r.patient}</td>
              <td>{r.time}</td>
              <td>
                {r.done
                  ? <Done>✓ Done</Done>
                  : <Pending>↪ Pending</Pending>
                }
              </td>
            </tr>
          ))}
        </tbody>
      </RoundsTable>
    </PageWrap>
  );
}

const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const RoundsTable = styled.table`width:100%; border-collapse:collapse; th,td{padding:.75em 1em; border-bottom:1px solid #e8eefb; font-size:1em;} th{color:#3c537b;}`;
const Done = styled.span`color:#18a76c; font-weight:700;`;
const Pending = styled.span`color:#b88a24; font-weight:700;`;
