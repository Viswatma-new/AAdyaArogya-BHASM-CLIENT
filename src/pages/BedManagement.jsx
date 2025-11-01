import React from "react";
import styled from "@emotion/styled";
import { FaBed } from "react-icons/fa";

const bedTypes = [
  { type: "General", color: "#14387e" },
  { type: "Shared", color: "#1373A9" },
  { type: "Luxury", color: "#c4af46" },
];

const beds = [
  { bedId: "G101", type: "General", occupied: true, patient: "Amit Singh" },
  { bedId: "G102", type: "General", occupied: false },
  { bedId: "S201", type: "Shared", occupied: true, patient: "Sunita Rao" },
  { bedId: "S202", type: "Shared", occupied: false },
  { bedId: "S203", type: "Shared", occupied: false },
  { bedId: "L301", type: "Luxury", occupied: false },
  { bedId: "L302", type: "Luxury", occupied: true, patient: "Vikas Kumar" },
];

export default function BedManagement() {
  return (
    <PageWrap>
      <h2>Bed Management</h2>
      <SectionRow>
        {bedTypes.map(bt => {
          const bedsByType = beds.filter(b => b.type === bt.type);
          const freeBeds = bedsByType.filter(bed => !bed.occupied).length;
          return (
            <BedCard key={bt.type} style={{ borderColor: bt.color + "77" }}>
              <TitleBar style={{ color: bt.color }}>
                {bt.type}
                <span style={{ marginLeft: "1.4em", fontSize: "1em", color: "#212" }}>
                  Free {freeBeds} / {bedsByType.length}
                </span>
              </TitleBar>
              <BedGrid>
                {bedsByType.map(bed => (
                  <BedIconCell key={bed.bedId} $free={!bed.occupied}>
                    <FaBed size={42} style={{ color: bed.occupied ? "#e54b4b" : "#67c686" }} />
                    <strong>{bed.bedId}</strong>
                    <Badge $free={!bed.occupied} style={{ marginTop: ".3em" }}>
                      {bed.occupied ? "Occupied" : "Free"}
                    </Badge>
                    {bed.occupied && <PatientTag>{bed.patient}</PatientTag>}
                  </BedIconCell>
                ))}
              </BedGrid>
            </BedCard>
          )
        })}
      </SectionRow>
    </PageWrap>
  )
}

const PageWrap = styled.div`
  padding:2em 3em; display:flex;flex-direction:column; gap:.7em;
  background:#f7fafc;
  h2 { color:#14387e; margin-bottom:.9em; }
`;

const SectionRow = styled.div`
  display:flex; gap:2.5em; flex-wrap:wrap;
`;

const BedCard = styled.div`
  background:#fff; border-radius:13px; box-shadow:0 2px 12px #e8eefb79;
  border:2.5px solid #14387e22; padding:1.2em 1.6em; min-width:220px;
  display:flex; flex-direction:column; align-items:flex-start; gap:.75em;
`;

const TitleBar = styled.div`
  font-size:1.22em; font-weight:700; margin-bottom:.3em; letter-spacing:.01em;
`;

const BedGrid = styled.div`
  display:grid; grid-template-columns:repeat(2, 1fr); gap:1.2em;
`;

const BedIconCell = styled.div`
  background:#f6f9fc; border-radius:12px; box-shadow:0 1px 6px #dde6f966;
  padding:.9em .9em .5em .9em; display:flex; flex-direction:column; align-items:center;
  border:2px solid ${({$free}) => $free ? "#67c68633" : "#e54b4b22"};
  transition:.18s border;
`;

const Badge = styled.span`
  background: ${({$free}) => $free ? "#67c68633" : "#e54b4b22"};
  color: ${({$free}) => $free ? "#187928" : "#e54b4b"};
  font-weight:600; font-size:.98em; border-radius:6px; padding:.1em .7em;
`;

const PatientTag = styled.div`
  margin-top:.18em; background:#fae7e7; border-radius:6px; color:#b41717;
  font-size:.96em; padding:.13em .7em;
`;
