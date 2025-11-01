import React, { useState } from "react";
import styled from "@emotion/styled";
import { Tabs, Tab } from "./Tabs";
import { FaPills, FaBoxes, FaClipboardList } from "react-icons/fa";

const pendingPrescriptions = [
  { id: "RX001", patient: "Amit Singh", umiId: "UMI20250101", doctor: "Dr. Shah", status: "Pending" },
  { id: "RX002", patient: "Sunita Rao", umiId: "UMI20250123", doctor: "Dr. Khan", status: "Dispensed" },
];

const inventory = [
  { drug: "Paracetamol", stock: 280 },
  { drug: "Amoxicillin", stock: 26 },
  { drug: "Metformin", stock: 170 },
];

export default function PharmacyDashboard() {
  const [tab, setTab] = useState("prescriptions");
  const cur = pendingPrescriptions[0];

  return (
    <DashWrap>
      <StatsRow>
        <StatCard>
          <FaPills /> <span>Pending Prescriptions</span>
          <strong>{pendingPrescriptions.filter(p=>p.status==="Pending").length}</strong>
        </StatCard>
        <StatCard>
          <FaBoxes /> <span>Low Inventory</span>
          <strong>{inventory.filter(d=>d.stock<50).length}</strong>
        </StatCard>
      </StatsRow>
      <Grid>
        <Column>
          <Tabs value={tab} onChange={setTab}>
            <Tab label="Prescriptions" value="prescriptions">
              <Table>
                <thead>
                  <tr>
                    <th>Prescription#</th>
                    <th>Patient</th>
                    <th>UMI</th>
                    <th>Doctor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingPrescriptions.map(p=>(
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.patient}</td>
                      <td>{p.umiId}</td>
                      <td>{p.doctor}</td>
                      <td>
                        <Badge $status={p.status}>{p.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Tab>
            <Tab label="Inventory" value="inventory">
              <Table>
                <thead>
                  <tr>
                    <th>Drug</th>
                    <th>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map(d=>(
                    <tr key={d.drug}>
                      <td>{d.drug}</td>
                      <td>
                        <Badge $stock={d.stock}>{d.stock}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Tab>
            <Tab label="Requests & Returns" value="requests">
              <div>
                Requests and returns panel (API connect, status list, forms) go here.
              </div>
            </Tab>
            <Tab label="Reports" value="reports">
              <div>Reports panel (generate/view pharmacy reports & audits).</div>
            </Tab>
          </Tabs>
        </Column>
        <Panel>
          <h4>Prescription Details</h4>
          {cur ? (
            <Detail>
              <div><strong>Patient:</strong> {cur.patient}</div>
              <div><strong>Doctor:</strong> {cur.doctor}</div>
              <div><strong>Status:</strong> <Badge $status={cur.status}>{cur.status}</Badge></div>
              <div><strong>Drugs:</strong> Paracetamol (500mg x 3d), Amoxicillin (250mg x 5d)</div>
              <div><strong>Payment:</strong> Insurance</div>
            </Detail>
          ) : <span>Select a prescription</span>}
        </Panel>
      </Grid>
    </DashWrap>
  );
}

const DashWrap = styled.div`
  padding:2em 2.6em 2.4em 2.3em; display:flex; flex-direction:column;
`;
const StatsRow = styled.div`
  display:flex; gap:2.5em; margin-bottom:2.5em;
`;
const StatCard = styled.div`
  background:${({theme})=>theme.colors.surface};border-radius:11px; box-shadow:${({theme})=>theme.shadow};
  padding:1.25em 2.5em; min-width:165px;color:${({theme})=>theme.colors.primary};
  display:flex;flex-direction:column;align-items:center;font-size:1.12em;gap:.39em;
  svg{font-size:1.45em;}
  strong{font-size:1.34em;color:#1b2950;margin:2px 0;}
`;
const Grid = styled.div`display:flex;gap:2.5em;`;
const Column = styled.div`width:340px;`;
const Panel = styled.div`background:#fff; border-radius:13px;box-shadow:0 2px 10px #e8eefb77;flex:1; min-width:340px;max-width:540px; padding:1.6em 2em; display:flex;flex-direction:column;`;
const Table = styled.table`width:100%;border-collapse:collapse; th,td{padding:.66em 1em;border-bottom:1px solid #edf1f6;}th{text-align:left;} `;
const Badge = styled.span`
  background:${({$status,$stock})=> $status==="Pending"?"#e54b4b22":$status==="Dispensed"?"#4fa94833":$stock<50?"#e54b4b22":"#4fa94833"};
  color:${({$status,$stock})=> $status==="Pending"?"#e54b4b":$status==="Dispensed"?"#187928":$stock<50?"#e54b4b":"#187928"};
  border-radius:5px;font-weight:600;padding:.25em .8em;
`;
const Detail = styled.div`
  display:flex; flex-direction:column;gap:.8em;font-size:1.07em;padding-top:.3em;
`;
