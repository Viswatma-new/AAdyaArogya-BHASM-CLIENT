import React from "react";
import styled from "@emotion/styled";
import { FaCapsules, FaUser, FaCheckCircle } from "react-icons/fa";

const prescriptions = [
  { patient: "Amit Singh", umiId: "UMI20250101", drugs: ["Paracetamol 500mg", "Amoxicillin"], status: "Pending" },
  { patient: "Sunita Rao", umiId: "UMI20250102", drugs: ["Ibuprofen"], status: "Dispensed" },
];

export default function PharmacyPrescriptions() {
  return (
    <PageWrap>
      <h2><FaCapsules /> Pending Prescriptions</h2>
      <RxList>
        {prescriptions.map((rx, i) => (
          <RxCard key={i}>
            <FaUser style={{marginRight:".45em", color:"#1373A9"}} /> {rx.patient} ({rx.umiId})
            <Prescrips>{rx.drugs.map(d => <DrugPill key={d}>{d}</DrugPill>)}</Prescrips>
            <RxStatus $status={rx.status}>{rx.status}</RxStatus>
          </RxCard>
        ))}
      </RxList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const RxList = styled.div`display:flex;flex-wrap:wrap;gap:1.4em;`;
const RxCard = styled.div`background:#fff;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;padding:1.2em 1.7em;font-weight:500; display:flex; flex-direction:column; gap:.7em;`;
const Prescrips = styled.div`margin-top:.4em;display:flex;gap:1.2em;flex-wrap:wrap;`;
const DrugPill = styled.span`background:#e6f4fc;color:#1373A9;padding:.3em .88em;border-radius:1em;font-weight:600;`;
const RxStatus = styled.span`margin-left:0;background:${({$status})=>$status==="Pending"?"#e54b4b22":"#aeda7a44"};color:${({$status})=>$status==="Pending"?"#e54b4b":"#187928"};border-radius:7px;font-weight:600;padding:.21em .68em; align-self:flex-end;`;
