import React from "react";
import styled from "@emotion/styled";
import { FaCapsules, FaUser } from "react-icons/fa";

const prescriptionsByPatient = [
  {
    name: "Amit Singh", umiId: "UMI20250101",
    prescriptions: [
      { date: "2025-11-01", drug: "Paracetamol", dose: "2x/day", days: "5" },
      { date: "2025-09-22", drug: "Amoxicillin", dose: "1x/day", days: "7" }
    ]
  },
  {
    name: "Sunita Rao", umiId: "UMI20250102",
    prescriptions: [
      { date: "2025-10-14", drug: "Diclofenac", dose: "2x/day", days: "4" }
    ]
  }
];

export default function DoctorPrescriptions() {
  return (
    <PageWrap>
      <h2><FaCapsules /> Prescriptions Given</h2>
      {prescriptionsByPatient.map(p => (
        <PatientSection key={p.umiId}>
          <FaUser style={{marginRight:".35em", color:"#1373A9"}} />
          <strong>{p.name}</strong> <Id>({p.umiId})</Id>
          <RxList>
            {p.prescriptions.map((rx,i) => (
              <RxItem key={i}>
                <RxDate>{rx.date}</RxDate>
                {rx.drug} — <RxDose>{rx.dose}, {rx.days} days</RxDose>
              </RxItem>
            ))}
          </RxList>
        </PatientSection>
      ))}
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const PatientSection = styled.div`margin-bottom:1.4em;`;
const Id = styled.span`font-size:.97em;color:#888;margin-left:.4em;`;
const RxList = styled.div`margin-top:.7em;display:flex;flex-direction:column;gap:.65em;`;
const RxItem = styled.div`display:flex;align-items:center;gap:.7em;background:#e6f4fc;padding:.7em 1.3em;border-radius:7px;box-shadow:0 1px 4px #b7d7eb2f; font-weight:500;`;
const RxDate = styled.span`color:#1373A9;font-weight:600;min-width:90px;`;
const RxDose = styled.span`color:#777;font-weight:400;`;
