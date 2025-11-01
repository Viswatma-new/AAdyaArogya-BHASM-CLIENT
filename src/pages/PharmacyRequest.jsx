import React from "react";
import styled from "@emotion/styled";
import { FaPaperPlane, FaUser } from "react-icons/fa";

const requests = [
  { requester: "Dr. Shah", drug: "Metformin", qty: 20, status: "Pending" },
  { requester: "Dr. Khan", drug: "Ibuprofen", qty: 50, status: "Approved" },
];

export default function PharmacyRequests() {
  return (
    <PageWrap>
      <h2><FaPaperPlane /> Drug Requests</h2>
      <RequestList>
        {requests.map((r,i) => (
          <RequestCard key={i}>
            <span><FaUser style={{marginRight:".37em", color:"#1373A9"}}/>{r.requester}</span>
            <DrugBadge>{r.drug}</DrugBadge>
            <ReqQty>{r.qty} tabs</ReqQty>
            <ReqStatus $approved={r.status==="Approved"}>{r.status}</ReqStatus>
          </RequestCard>
        ))}
      </RequestList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const RequestList = styled.div`display:flex;flex-wrap:wrap;gap:1.1em;`;
const RequestCard = styled.div`background:#fff;padding:1.2em 1.5em;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;min-width:210px;display:flex;flex-direction:column;gap:.32em;`;
const DrugBadge = styled.span`background:#e6f4fc;color:#1373A9;padding:.19em .68em;border-radius:1em;font-weight:600;margin-top:.37em;`;
const ReqQty = styled.span`color:#444;font-size:.97em;font-weight:500;margin-top:.18em;`;
const ReqStatus = styled.span`
  background:${({$approved})=>$approved?"#aeda7a44":"#ffd52222"};
  color:${({$approved})=>$approved?"#187928":"#c4970c"};
  border-radius:6px;font-weight:600;padding:.15em .69em;margin-top:.15em;
`;
