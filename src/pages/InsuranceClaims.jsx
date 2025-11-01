import React from "react";
import styled from "@emotion/styled";
import { FaFileMedical, FaUser } from "react-icons/fa";

const claims = [
  { patient: "Amit Singh", umiId: "UMI20250101", amount: 30000, service: "Surgery", status: "Pending" },
  { patient: "Sunita Rao", umiId: "UMI20250102", amount: 9100, service: "Lab+OPD", status: "Pending" },
];

export default function InsuranceClaims() {
  return (
    <PageWrap>
      <h2><FaFileMedical /> Pending Insurance Claims</h2>
      <ClaimList>
        {claims.map((c, i) => (
          <ClaimCard key={i}>
            <FaUser style={{marginRight:".45em", color:"#1373A9"}} /> {c.patient} ({c.umiId})
            <ClaimAmount>₹{c.amount}</ClaimAmount>
            <ClaimService>{c.service}</ClaimService>
            <ClaimStatus $pending={c.status==="Pending"}>{c.status}</ClaimStatus>
          </ClaimCard>
        ))}
      </ClaimList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const ClaimList = styled.div`display:flex;flex-wrap:wrap;gap:1.4em;`;
const ClaimCard = styled.div`background:#fff;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;padding:1.1em 2em;font-weight:500;display:flex;flex-direction:column;gap:.4em;`;
const ClaimAmount = styled.div`color:#2d2;font-weight:700;font-size:1.12em;margin-top:.2em;`;
const ClaimService = styled.div`font-size:1.06em;color:#1373A9;`;
const ClaimStatus = styled.div`margin-top:.55em;font-weight:700;color:${({$pending})=>$pending?"#e54b4b":"#67c686"};`;
