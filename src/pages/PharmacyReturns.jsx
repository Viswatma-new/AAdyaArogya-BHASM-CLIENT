import React from "react";
import styled from "@emotion/styled";
import { FaArrowLeft, FaCapsules } from "react-icons/fa";

const returns = [
  { drug: "Ibuprofen", qty: 18, from: "Ward 2", status: "Processed" },
  { drug: "Metformin", qty: 6, from: "Ward 1", status: "Pending" },
];

export default function PharmacyReturns() {
  return (
    <PageWrap>
      <h2><FaArrowLeft /> Drug Returns</h2>
      <ReturnList>
        {returns.map((r,i) => (
          <ReturnCard key={i}>
            <Drug>{r.drug}</Drug>
            <Qty>{r.qty} tabs</Qty>
            <FromLabel>From: {r.from}</FromLabel>
            <ReturnStatus $pending={r.status==="Pending"}>{r.status}</ReturnStatus>
          </ReturnCard>
        ))}
      </ReturnList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const ReturnList = styled.div`display:flex;flex-wrap:wrap;gap:1.1em;`;
const ReturnCard = styled.div`background:#fff;padding:1.13em 1.5em;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;min-width:210px;display:flex;flex-direction:column;gap:.28em;`;
const Drug = styled.span`background:#e6f4fc;color:#1373A9;padding:.22em .6em;border-radius:1em;font-weight:600;`;
const Qty = styled.span`color:#444;margin-top:.13em;font-size:.99em;`;
const FromLabel = styled.span`color:#888; font-size:.95em;margin-top:.13em;`;
const ReturnStatus = styled.span`
  background:${({$pending})=>$pending?"#ffd52222":"#aeda7a44"};
  color:${({$pending})=>$pending?"#c4970c":"#187928"};
  border-radius:6px;font-weight:600;padding:.12em .6em;margin-top:.15em;
`;
