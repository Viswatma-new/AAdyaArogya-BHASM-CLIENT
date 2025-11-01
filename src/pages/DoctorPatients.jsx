import React from "react";
import styled from "@emotion/styled";
import { FaUser, FaNotesMedical } from "react-icons/fa";

const seenPatients = [
  {
    name: "Amit Singh", umiId: "UMI20250101",
    visits: [
      { date: "2025-11-01", summary: "Fever, viral diagnosed, treated with antibiotics" },
      { date: "2025-09-22", summary: "Routine checkup, normal." }
    ]
  },
  {
    name: "Sunita Rao", umiId: "UMI20250102",
    visits: [
      { date: "2025-10-14", summary: "Fracture, surgery done, physiotherapy advised" }
    ]
  }
];

export default function DoctorPatients() {
  return (
    <PageWrap>
      <h2><FaUser /> Patients Seen</h2>
      {seenPatients.map(p => (
        <PatientCard key={p.umiId}>
          <Name>{p.name}</Name> <Id>({p.umiId})</Id>
          <VisitList>
            {p.visits.map((v,i) => (
              <Visit key={i}>
                <VisitDate>{v.date}</VisitDate> <FaNotesMedical style={{margin:"0 .5em 0 .8em", color:"#1373A9"}}/>
                <VisitSummary>{v.summary}</VisitSummary>
              </Visit>
            ))}
          </VisitList>
        </PatientCard>
      ))}
    </PageWrap>
  );
}

const PageWrap = styled.div`
  padding:2em 2.8em; background:#f7fafc;
  h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;}
`;
const PatientCard = styled.div`
  background:#fff; border-radius:13px; box-shadow:0 2px 14px #e8eefb73;
  padding:1.2em 2em; margin-bottom:1.2em;
`;
const Name = styled.span`font-size:1.14em;font-weight:700;color:#14387e;`;
const Id = styled.span`font-size:.98em;color:#888;margin-left:.5em;`;
const VisitList = styled.div`margin-top:.5em;display:flex;flex-direction:column;gap:.7em;`;
const Visit = styled.div`display:flex;align-items:center;gap:.7em;`;
const VisitDate = styled.span`color:#1373A9;font-weight:600;min-width:90px;`;
const VisitSummary = styled.span`color:#444;`;
