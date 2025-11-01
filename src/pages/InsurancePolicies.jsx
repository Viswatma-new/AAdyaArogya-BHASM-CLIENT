import React from "react";
import styled from "@emotion/styled";
import { FaFileAlt } from "react-icons/fa";

const policies = [
  { holder: "Amit Singh", policyNo: "XJHS8480", provider: "StarHealth", expiry: "2026-03-31" },
  { holder: "Manoj Joshi", policyNo: "MED78899", provider: "MediCare", expiry: "2025-12-01" },
];

export default function InsurancePolicies() {
  return (
    <PageWrap>
      <h2><FaFileAlt /> Policies</h2>
      <PolicyTable>
        <thead>
          <tr>
            <th>Holder</th><th>Policy #</th><th>Provider</th><th>Expiry</th>
          </tr>
        </thead>
        <tbody>
          {policies.map((p,i) => (
            <tr key={i}>
              <td>{p.holder}</td>
              <td>{p.policyNo}</td>
              <td>{p.provider}</td>
              <td>{p.expiry}</td>
            </tr>
          ))}
        </tbody>
      </PolicyTable>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const PolicyTable = styled.table`width:100%; border-collapse:collapse; th,td{padding:.71em 1em; border-bottom:1px solid #e8eefb; font-size:1em;} th{color:#3c537b;}`;
