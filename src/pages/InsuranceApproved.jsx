import React from "react";
import styled from "@emotion/styled";
import { FaCheckCircle, FaUser } from "react-icons/fa";

const claims = [
  { patient: "Manoj Joshi", umiId: "UMI20250115", amount: 18700, service: "Angiography", status: "Approved" },
  { patient: "Amit Singh", umiId: "UMI20250101", amount: 30000, service: "Surgery", status: "Approved" },
];

export default function InsuranceApproved() {
  return (
    <PageWrap>
      <h2><FaCheckCircle /> Approved Claims</h2>
      <ClaimList>
        {claims.map((c, i) => (
          <ClaimCard key={i}>
            <FaUser style={{marginRight:".45em", color:"#1373A9"}} /> {c.patient} ({c.umiId})
            <ClaimAmount>₹{c.amount}</ClaimAmount>
            <ClaimService>{c.service}</ClaimService>
            <ClaimStatus $pending={false}>{c.status}</ClaimStatus>
          </ClaimCard>
        ))}
      </ClaimList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#67c686; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const ClaimList = styled.div`display:flex;flex-wrap:wrap;gap:1.4em;`;
const ClaimCard = styled.div`background:#fff;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;padding:1.1em 2em;font-weight:500;display:flex;flex-direction:column;gap:.4em;`;
const ClaimAmount = styled.div`color:#2d2;font-weight:700;font-size:1.12em;margin-top:.2em;`;
const ClaimService = styled.div`font-size:1.06em;color:#1373A9;`;
const ClaimStatus = styled.div`margin-top:.55em;font-weight:700;color:#67c686;`;
