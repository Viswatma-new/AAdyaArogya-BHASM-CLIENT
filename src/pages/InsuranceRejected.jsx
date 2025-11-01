import React from "react";
import styled from "@emotion/styled";
import { FaTimesCircle, FaUser } from "react-icons/fa";

const claims = [
  { patient: "Jaya Patel", umiId: "UMI20250125", amount: 2600, service: "OPD", status: "Rejected", reason: "Document Missing" },
];

export default function InsuranceRejected() {
  return (
    <PageWrap>
      <h2><FaTimesCircle /> Rejected Claims</h2>
      <ClaimList>
        {claims.map((c, i) => (
          <ClaimCard key={i}>
            <FaUser style={{marginRight:".45em", color:"#1373A9"}} /> {c.patient} ({c.umiId})
            <ClaimAmount>₹{c.amount}</ClaimAmount>
            <ClaimService>{c.service}</ClaimService>
            <ClaimStatus $rejected={true}>{c.status}</ClaimStatus>
            <Reason>Reason: {c.reason}</Reason>
          </ClaimCard>
        ))}
      </ClaimList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#e54b4b; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const ClaimList = styled.div`display:flex;flex-wrap:wrap;gap:1.4em;`;
const ClaimCard = styled.div`background:#fff;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;padding:1.1em 2em;font-weight:500;display:flex;flex-direction:column;gap:.4em;`;
const ClaimAmount = styled.div`color:#2d2;font-weight:700;font-size:1.12em;margin-top:.2em;`;
const ClaimService = styled.div`font-size:1.06em;color:#1373A9;`;
const ClaimStatus = styled.div`margin-top:.55em;font-weight:700;color:#e54b4b;`;
const Reason = styled.div`color:#b41717; font-size:.99em; font-style:italic;margin-top:.3em;`;
