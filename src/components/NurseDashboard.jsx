import React, { useState } from "react";
import styled from "@emotion/styled";
import { Tabs, Tab } from "./Tabs";
import { FaBed, FaNotesMedical, FaUserNurse } from "react-icons/fa";

const wardBeds = [
  { bedId: "B101", name: "Amit Singh", status: "Occupied" },
  { bedId: "B102", name: "Empty", status: "Free" },
  { bedId: "B103", name: "Sunita Rao", status: "Occupied" },
];

const selectedPatient = {
  name: "Amit Singh",
  umiId: "UMI20250101",
  status: "Admitted",
  careNotes: [
    { ts: "2025-11-01 10:10", note: "Vitals taken, BP 120/80" },
    { ts: "2025-11-01 10:16", note: "Temp 98.7°F, stable" },
  ],
};

export default function NurseDashboard() {
  const [tab, setTab] = useState("vitals");

  return (
    <DashWrap>
      <StatsRow>
        <StatCard>
          <FaUserNurse /> <span>Admitted Patients</span>
          <strong>{wardBeds.filter(bed=>bed.status==="Occupied").length}</strong>
        </StatCard>
        <StatCard>
          <FaBed /> <span>Total Beds</span>
          <strong>{wardBeds.length}</strong>
        </StatCard>
      </StatsRow>
      <Grid>
        <Column>
          <h4>Ward Bed Grid</h4>
          <BedGrid>
            {wardBeds.map(bed=>(
              <BedCell key={bed.bedId} $status={bed.status}>
                <strong>{bed.bedId}</strong>
                <div>{bed.name}</div>
                <Badge $status={bed.status}>{bed.status}</Badge>
              </BedCell>
            ))}
          </BedGrid>
        </Column>
        <Panel>
          <Tabs value={tab} onChange={setTab}>
            <Tab label="Vitals" value="vitals">
              <Detail>
                <div><strong>Patient:</strong> {selectedPatient.name}</div>
                <div><strong>UMI:</strong> {selectedPatient.umiId}</div>
                <div><strong>Status:</strong> {selectedPatient.status}</div>
                <div><strong>Vitals:</strong> BP 120/80, Temp 98.7F</div>
              </Detail>
            </Tab>
            <Tab label="Care Notes" value="notes">
              <div>
                <strong>Care notes/history:</strong>
                <ul>
                  {selectedPatient.careNotes.map(n=>(
                    <li key={n.ts}>{n.ts}: {n.note}</li>
                  ))}
                </ul>
              </div>
            </Tab>
            <Tab label="Medication Admin" value="meds">
              <div>Mark medication given/skipped, notify missed/admin logs.</div>
            </Tab>
            <Tab label="Alerts/Handover" value="alerts">
              <div>Patient alerts (fall risk, allergy) and handover notes.</div>
            </Tab>
          </Tabs>
        </Panel>
      </Grid>
    </DashWrap>
  );
}

const DashWrap = styled.div`padding:2em 2.6em 2.4em 2.3em;display:flex;flex-direction:column;`;
const StatsRow = styled.div`display:flex;gap:2.5em;margin-bottom:2.5em;`;
const StatCard = styled.div`
  background:${({theme})=>theme.colors.surface};border-radius:11px;box-shadow:${({theme})=>theme.shadow};
  padding:1.25em 2.5em;min-width:165px;color:${({theme})=>theme.colors.primary};
  display:flex;flex-direction:column;align-items:center;font-size:1.12em;gap:.39em;
  svg{font-size:1.45em;}
  strong{font-size:1.34em;color:#1b2950;margin:2px 0;}
`;
const Grid = styled.div`display:flex;gap:2.5em;`;
const Column = styled.div`width:330px;`;
const BedGrid = styled.div`display:grid;grid-template-columns:repeat(2,1fr);gap:1.2em;`;
const BedCell = styled.div`
  background:#fff;border-radius:9px;box-shadow:0 1.5px 6px #dde6f977;
  padding:.9em 1.6em; display:flex;flex-direction:column;align-items:center;gap:.25em;
  border:2px solid ${({$status,theme})=>$status==="Occupied"?theme.colors.accent:"#8cbc7e44"};
  min-width:110px;
`;
const Badge = styled.span`
  background:${({$status})=>$status==="Occupied"?"#1373A933":"#e54b4b22"};
  color:${({$status})=>$status==="Occupied"?"#1373A9":"#e54b4b"};
  border-radius:4px;font-weight:600;font-size:.98em;padding:.13em .6em;
`;
const Panel = styled.div`background:#fff;border-radius:13px;box-shadow:0 2px 10px #e8eefb77;flex:1; min-width:340px;max-width:540px; padding:1.6em 2em; display:flex;flex-direction:column;`;
const Detail = styled.div`display:flex;flex-direction:column;gap:.8em;font-size:1.09em;padding-top:.3em;`;
