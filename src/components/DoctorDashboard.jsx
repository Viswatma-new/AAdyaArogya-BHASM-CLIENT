import React, { useRef, useState } from "react";
import styled from "@emotion/styled";
import { Tabs, Tab } from "./Tabs";
import CollapsibleTabPanel from "./CollapsibleTabPanel";
import Modal from "react-modal";
import { FaUserMd, FaCapsules, FaPlus, FaUndo, FaVial, FaMicroscope, FaPrint, FaFilePdf, FaEye, FaTimes } from "react-icons/fa";

Modal.setAppElement('#root');

const schedule = [
  { token: 20, patient: "Amit Singh", time: "10:30am", status: "Waiting" },
  { token: 21, patient: "Sunita Rao", time: "10:45am", status: "With Doctor" },
];
const activePatient = {
  name: "Amit Singh",
  umiId: "UMI20250101",
  vitals: { bp: "120/80", temp: "98.7F", hr: 71 },
};
const mockReports = [
  { id: "r1", name: "CBC Report.pdf", url: "/cbc-demo.pdf" },
  { id: "r2", name: "X-Ray.jpg", url: "/xray-demo.jpg" },
];

export default function DoctorDashboard() {
  const [tab, setTab] = useState("current");

  // Prescription form state
  const [drug, setDrug] = useState("");
  const [dose, setDose] = useState("1");
  const [days, setDays] = useState("1");
  const [prescriptions, setPrescriptions] = useState([]);
  const [followup, setFollowup] = useState("");

  // Lab/Imaging
  const [lab, setLab] = useState("");
  const [imaging, setImaging] = useState("");
  const [orders, setOrders] = useState([]);

  // Notes
  const [note, setNote] = useState("");

  // Reports docs modal
  const [reportModal, setReportModal] = useState(null);

  // Refer/Discharge
  const [referModalOpen, setReferModalOpen] = useState(false);
  const [referTo, setReferTo] = useState("");
  const [dischargeText, setDischargeText] = useState("");
  const [dischargeModalOpen, setDischargeModalOpen] = useState(false);

  // PDF Print
  const printAreaRef = useRef();

  // -- Rx add/clear --
  function addPrescription(e) {
    e.preventDefault();
    if (!drug) return;
    setPrescriptions(prev => prev.concat([{ drug, dose, days }]));
    setDrug(""); setDose("1"); setDays("1");
  }
  function resetPrescription() {
    setDrug(""); setDose("1"); setDays("1");
    setFollowup("");
    setPrescriptions([]);
  }
  // -- Orders add --
  function addOrder(type, value) {
    setOrders(prev => prev.concat([{ type, value }]));
    if (type === "Lab") setLab("");
    if (type === "Imaging") setImaging("");
  }

  // -- Printing --
  function handlePrint() {
    if (printAreaRef.current) {
      window.print();
    }
  }

  // --------
  return (
    <DashWrap>
      <StatsRow>
        <StatCard>
          <FaUserMd /> <span>Today's Appointments</span>
          <strong>{schedule.length}</strong>
        </StatCard>
        <StatCard>
          <FaCapsules /> <span>Prescriptions</span>
          <strong>{prescriptions.length}</strong>
        </StatCard>
      </StatsRow>
      <Grid>
        <Column>
          <h4>Token List</h4>
          <Table>
            <thead>
              <tr>
                <th>Token#</th>
                <th>Patient</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map(s => (
                <tr key={s.token}>
                  <td>{s.token}</td>
                  <td>{s.patient}</td>
                  <td>{s.time}</td>
                  <td>
                    <Badge $status={s.status}>{s.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Column>
        <Panel>
          <Tabs value={tab} onChange={setTab}>
            <Tab label="Current Visit" value="current">
              <CollapsibleTabPanel label="Current Visit">
                <Detail ref={printAreaRef} id="print-this">
                  <div><strong>Patient:</strong> {activePatient.name}</div>
                  <div><strong>UMI:</strong> {activePatient.umiId}</div>
                  <div><strong>Vitals:</strong> BP {activePatient.vitals.bp}, Temp {activePatient.vitals.temp}, HR {activePatient.vitals.hr}</div>
                  <div><strong>Symptoms:</strong> Headache, fever</div>
                  <div><strong>Diagnosis:</strong> Viral illness</div>
                  <div><strong>Prescription:</strong></div>
                  <ul>
                  {prescriptions.map((p, i) => (
                    <li key={i}>{p.drug}, {p.dose}x/day, {p.days} days</li>
                  ))}
                  </ul>
                  {followup && <div><strong>When to come back:</strong> {followup}</div>}
                  <div><strong>Orders:</strong></div>
                  <ul>
                  {orders.map((o, i) => (<li key={i}>{o.type}: {o.value}</li>))}
                  </ul>
                  <div><strong>Notes:</strong> {note}</div>
                </Detail>
                <div style={{ marginTop: "1em", textAlign:"right" }}>
                  <PrintBtn onClick={handlePrint}><FaPrint /> Print</PrintBtn>
                </div>
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Prescription" value="prescription">
              <CollapsibleTabPanel label="Prescription">
                <form onSubmit={addPrescription}>
                  <FormRow>
                    <label>
                      Drug Name
                      <input value={drug} onChange={e => setDrug(e.target.value)} placeholder="e.g. Paracetamol" required />
                    </label>
                    <label>
                      Doses per Day
                      <select value={dose} onChange={e => setDose(e.target.value)}>
                        <option>1</option><option>2</option><option>3</option><option>4</option>
                      </select>
                    </label>
                    <label>
                      Days
                      <input type="number" min="1" max="30" value={days} onChange={e => setDays(e.target.value)} style={{ width: "55px" }} />
                    </label>
                    <AddBtn type="submit"><FaPlus /> Add</AddBtn>
                    <ResetBtn type="button" onClick={resetPrescription}><FaUndo /> Reset</ResetBtn>
                  </FormRow>
                  <PrescripList>
                    {prescriptions.length === 0 && <div style={{ color: "#bbb", marginTop: ".5em" }}>No medicines added.</div>}
                    {prescriptions.map((p, i) => (
                      <RxItem key={i}>
                        <span>{p.drug}</span>
                        <Dose>{p.dose}x/day · {p.days} days</Dose>
                      </RxItem>
                    ))}
                  </PrescripList>
                  <FormRow style={{ marginTop: "1.2em" }}>
                    <label>
                      When to come back?
                      <input type="text" value={followup} onChange={e => setFollowup(e.target.value)} placeholder="e.g. After 5 days or if fever returns" />
                    </label>
                  </FormRow>
                </form>
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Orders" value="orders">
              <CollapsibleTabPanel label="Orders">
                <FormRow>
                  <label>
                    Lab Test
                    <input value={lab} onChange={e => setLab(e.target.value)} placeholder="e.g. CBC" />
                  </label>
                  <OrderBtn type="button" onClick={() => lab && addOrder("Lab", lab)}>
                    <FaVial /> Add
                  </OrderBtn>
                </FormRow>
                <FormRow>
                  <label>
                    Imaging
                    <input value={imaging} onChange={e => setImaging(e.target.value)} placeholder="e.g. X-Ray Chest" />
                  </label>
                  <OrderBtn type="button" onClick={() => imaging && addOrder("Imaging", imaging)}>
                    <FaMicroscope /> Add
                  </OrderBtn>
                </FormRow>
                <PrescripList>
                  {orders.length === 0 && <div style={{ color: "#bbb", marginTop: ".5em" }}>No orders yet.</div>}
                  {orders.map((o, i) => (
                    <RxItem key={i}>{o.type}: {o.value}</RxItem>
                  ))}
                </PrescripList>
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Reports" value="reports">
              <CollapsibleTabPanel label="Reports">
                <ReportsRow>
                  {mockReports.map(doc => (
                    <ReportThumb key={doc.id} onClick={() => setReportModal(doc)}>
                      <FaFilePdf size={34} style={{ margin: "0 1.2em 0 0", color: "#e54b4b" }} />
                      {doc.name}
                      <FaEye style={{marginLeft:"auto"}} />
                    </ReportThumb>
                  ))}
                </ReportsRow>
                <Modal
                  isOpen={!!reportModal}
                  onRequestClose={() => setReportModal(null)}
                  style={{
                    content: {
                      zIndex: 2000,
                      maxWidth: "760px",
                      minHeight:"80vh",
                      margin: "auto",
                      padding: "1.8em",
                      background: "#fff",
                      borderRadius:"11px"
                    },
                    overlay: { backgroundColor: "rgba(38,55,96,0.33)", zIndex:999 },
                  }}
                >
                  <ModalToolbar>
                    <FaTimes onClick={() => setReportModal(null)} size={22} style={{cursor:"pointer", color:"#14387e"}} />
                    <span style={{ fontWeight:"bold", marginLeft:".5em", fontSize:"1.15em" }}>{reportModal && reportModal.name}</span>
                  </ModalToolbar>
                  <iframe
                    src={reportModal && reportModal.url}
                    title={reportModal && reportModal.name}
                    style={{ width: "100%", height: "67vh", border: "none", marginTop:"1em" }}
                  />
                </Modal>
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Notes" value="notes">
              <CollapsibleTabPanel label="Clinical Notes">
                <NotesArea value={note} onChange={e => setNote(e.target.value)} placeholder="Type notes here..." />
              </CollapsibleTabPanel>
            </Tab>
            <Tab label="Refer/Discharge" value="discharge">
              <CollapsibleTabPanel label="Refer or Discharge">
                <div>
                  <strong>Patient:</strong> {activePatient.name} ({activePatient.umiId})
                  <ReferRow>
                    <ReferBtn type="button" onClick={() => setReferModalOpen(true)}>Refer</ReferBtn>
                    <ReferBtn type="button" onClick={() => setDischargeModalOpen(true)}>Discharge</ReferBtn>
                  </ReferRow>
                </div>
                <Modal
                  isOpen={referModalOpen}
                  onRequestClose={() => setReferModalOpen(false)}
                  style={{
                    content: { maxWidth:"440px",margin:"auto",padding:"2em",borderRadius:"12px"},
                    overlay:{backgroundColor:"rgba(38,55,96,0.33)"}
                  }}
                >
                  <h3>Refer Patient</h3>
                  <label>
                    Refer To (Hospital/Doctor)
                    <input style={{marginTop:".3em",width:"100%"}} value={referTo} onChange={e => setReferTo(e.target.value)} placeholder="e.g. City Heart Hospital (Dr. Smith)"/>
                  </label>
                  <ReferBtn style={{marginTop:"1.2em"}} onClick={() => setReferModalOpen(false)}>Save</ReferBtn>
                </Modal>
                <Modal
                  isOpen={dischargeModalOpen}
                  onRequestClose={() => setDischargeModalOpen(false)}
                  style={{
                    content: { maxWidth:"440px",margin:"auto",padding:"2em",borderRadius:"12px"},
                    overlay:{backgroundColor:"rgba(38,55,96,0.33)"}
                  }}
                >
                  <h3>Discharge Patient</h3>
                  <label>
                    Discharge Instructions
                    <textarea style={{width:"100%",marginTop:".3em",height:"90px"}} value={dischargeText} onChange={e => setDischargeText(e.target.value)} placeholder="e.g. Rest, complete antibiotics, return for suture removal." />
                  </label>
                  <ReferBtn style={{marginTop:"1.2em"}} onClick={() => setDischargeModalOpen(false)}>Save</ReferBtn>
                </Modal>
              </CollapsibleTabPanel>
            </Tab>
          </Tabs>
        </Panel>
      </Grid>
    </DashWrap>
  );
}

// --- styles (retaining your theme) ---
const DashWrap = styled.div`
  padding:2em 2.6em 2.4em 2.3em;display:flex;flex-direction:column;
`;
const StatsRow = styled.div`display:flex;gap:2.5em;margin-bottom:2.5em;`;
const StatCard = styled.div`
  background:${({theme})=>theme.colors.surface};border-radius:11px;box-shadow:${({theme})=>theme.shadow};
  padding:1.25em 2.5em;min-width:165px;color:${({theme})=>theme.colors.primary};
  display:flex;flex-direction:column;align-items:center;font-size:1.12em;gap:.39em;
  svg{font-size:1.45em;}
  strong{font-size:1.34em;color:#1b2950;margin:2px 0;}
`;
const Grid = styled.div`display:flex;gap:2.5em;`;
const Column = styled.div`width:335px;`;
const Table = styled.table`width:100%;border-collapse:collapse; th,td{padding:.66em 1em;border-bottom:1px solid #edf1f6;}th{text-align:left;}`;
const Badge = styled.span`
  background:${({$status})=>$status==="Waiting"?"#e54b4b22":$status==="With Doctor"?"#4fa94833":"#8883"};
  color:${({$status})=>$status==="Waiting"?"#e54b4b":$status==="With Doctor"?"#187928":"#888"};
  border-radius:5px;font-weight:600;padding:.25em .8em;
`;
const Panel = styled.div`
  background:#fff; border-radius:13px;box-shadow:0 2px 10px #e8eefb77;
  flex:1; min-width:340px;max-width:540px; padding:1.6em 2em;
  display:flex;flex-direction:column;
`;
const Detail = styled.div`
  display:flex;flex-direction:column;gap:.8em;font-size:1.09em;padding-top:.3em;
`;
const PrintBtn = styled.button`
  background:#1373A9;color:#fff;border:none;border-radius:7px;font-size:1.06em;font-weight:600;
  padding:.67em 1.55em;display:inline-flex;align-items:center;gap:.45em; cursor:pointer;
  &:hover{background:#0d4a70;}
`;

const FormRow = styled.div`
  display:flex;align-items:flex-end;gap:1.1em;margin-bottom:.7em;
  label { display:flex;flex-direction:column;gap:.13em;font-weight:500;font-size:1em; color:#17365a;}
  input,select,textarea {
    border:1.2px solid #b9cfee; border-radius:6px;background:#f6f9fc;
    font-size:1.08em;padding:.48em .85em; outline:none; min-width:98px;
    &:focus { border-color: #14387e; }
  }
  textarea {resize:vertical;}
`;

const PrescripList = styled.div`
  margin:.6em 0 0 0;display:flex;flex-wrap:wrap;gap:.98em;
`;

const RxItem = styled.span`
  background:#e6f4fc; color:#1373A9; border-radius:7px; padding:.37em 1.1em; display:flex;align-items:center;gap:.6em; font-weight:500;font-size:1em;
  box-shadow:0 1px 4px #b7d7eb2f;
`;

const Dose = styled.span`
  color:#444;font-weight:400; font-size:.97em;margin-left:.6em;
`;

const AddBtn = styled.button`
  background:#1373A9; color:#fff;border:none; border-radius:7px;
  padding:.66em 1.05em;font-weight:600;font-size:1.05em;display:flex;align-items:center;gap:.45em;cursor:pointer;
  &:hover {background:#0e547d;}
`;
const ResetBtn = styled.button`
  background:none;border:1.2px solid #e1cfcf;border-radius:7px;color:#c14444;
  padding:.6em 1.1em;font-weight:500;font-size:1.01em;display:flex;align-items:center;gap:.41em;cursor:pointer;
  margin-left:.5em;
  &:hover {background:#fae8e8;}
`;
const OrderBtn = styled(AddBtn)`
  background:#66a749;
  &:hover{background:#427a26;}
`;

const ReportsRow = styled.div`
  display:flex;flex-direction:column;gap:.8em;margin-top:.7em;
`;
const ReportThumb = styled.div`
  background:#f7f6e1; color:#b3681d; border-radius:9px; padding:1.2em 1.8em; font-size:1.08em; font-weight:500;
  display:flex;align-items:center;gap:.5em;cursor:pointer;transition:.12s box-shadow;
  border:2px solid #c4af4697;
  &:hover{background:#f4ead0;box-shadow:0 2px 12px #dae0c870;}
`;

const ModalToolbar = styled.div`
  display:flex;align-items:center;gap:.8em;margin-bottom:.3em;
`;

const NotesArea = styled.textarea`
  width:100%; min-height:120px; max-width:100%;padding:1.1em 1.2em; margin-top:.5em;
  border-radius:9px; border:1.2px solid #b9cfee; background:#fafeff;
  font-size:1.07em; color:#1a1111; font-family:inherit; resize:vertical;
  box-shadow:0 2px 14px #e8eefb13;
  &:focus { border-color: #1373A9;}
`;

const ReferRow = styled.div`display:flex;gap:1.1em;margin-top:1.7em;`;
const ReferBtn = styled.button`
  background:#c4af46;color:#fff;border:none;border-radius:7px;font-size:1.02em;
  padding:.61em 1.08em;font-weight:600;display:flex;align-items:center;gap:.33em;
  cursor:pointer;margin-bottom:.2em;
  &:hover{background:#998b43;}
`;
