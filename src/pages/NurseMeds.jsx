import React from "react";
import styled from "@emotion/styled";
import { FaCapsules, FaUser, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const meds = [
  { patient: "Amit Singh", drug: "Metformin", due: "09:00", given: true },
  { patient: "Sunita Rao", drug: "Insulin", due: "10:30", given: false },
];

export default function NurseMeds() {
  return (
    <PageWrap>
      <h2><FaCapsules /> Medication Admin</h2>
      <MedsList>
        {meds.map((m,i) => (
          <MedCard key={i} $given={m.given}>
            <FaUser style={{marginRight:".52em", color:"#1373A9"}} /> {m.patient}
            <MedLine>
              <DrugName>{m.drug}</DrugName>
              <Due>{m.due}</Due>
              {m.given
                ? <Given><FaCheckCircle /> Given</Given>
                : <Missed><FaTimesCircle /> Missed</Missed>
              }
            </MedLine>
          </MedCard>
        ))}
      </MedsList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const MedsList = styled.div`display:flex;flex-wrap:wrap;gap:1.1em;`;
const MedCard = styled.div`
  background:#fff;padding:1.06em 1.4em;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;min-width:236px;
  border-left:7px solid ${({$given}) => $given ? "#72c47d" : "#e54b4b44"};
  display:flex; flex-direction:column; gap:.39em; font-size:1.07em;
`;
const MedLine = styled.div`display:flex;align-items:center;gap:.95em;margin-top:.5em;`;
const DrugName = styled.span`color:#1373A9;font-weight:600;`;
const Due = styled.span`color:#888;`;
const Given = styled.span`color:#2d9954;display:flex;align-items:center;gap:.4em;font-weight:700;`;
const Missed = styled.span`color:#e54b4b;display:flex;align-items:center;gap:.4em;font-weight:700;`;

