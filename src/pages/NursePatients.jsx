import React from "react";
import styled from "@emotion/styled";
import { FaUserNurse, FaBed } from "react-icons/fa";

const patients = [
  { bedId: "B101", name: "Amit Singh", ward: "General", status: "Stable", vitals: "BP 120/80, 98.7F" },
  { bedId: "B102", name: "Sunita Rao", ward: "ICU", status: "Critical", vitals: "BP 96/58, 101.2F" },
];

export default function NursePatients() {
  return (
    <PageWrap>
      <h2><FaUserNurse /> Admitted Patients</h2>
      <Table>
        <thead>
          <tr>
            <th>Bed</th><th>Patient</th><th>Ward</th><th>Status</th><th>Vitals</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.bedId}>
              <td><FaBed style={{marginRight:".4em"}}/>{p.bedId}</td>
              <td>{p.name}</td>
              <td>{p.ward}</td>
              <td>{p.status}</td>
              <td>{p.vitals}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </PageWrap>
  );
}

const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const Table = styled.table`width:100%; border-collapse:collapse; th,td{padding:.75em 1em; border-bottom:1px solid #e8eefb; font-size:1em;} th{color:#3c537b;}`;
