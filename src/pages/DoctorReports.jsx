import React, { useState } from "react";
import styled from "@emotion/styled";
import Modal from "react-modal";
import { FaFilePdf, FaEye, FaTimes, FaUser } from "react-icons/fa";

const docsByPatient = [
  {
    name: "Amit Singh",
    umiId: "UMI20250101",
    reports: [
      { id: "r1", name: "CBC Report.pdf", url: "/cbc-demo.pdf" },
      { id: "r2", name: "X-Ray.jpg", url: "/xray-demo.jpg" },
    ]
  },
  {
    name: "Sunita Rao",
    umiId: "UMI20250102",
    reports: [
      { id: "r3", name: "Fracture Report.pdf", url: "/fracture-demo.pdf" }
    ]
  }
];

Modal.setAppElement('#root');

export default function DoctorReports() {
  const [reportModal, setReportModal] = useState(null);

  return (
    <PageWrap>
      <h2><FaFilePdf /> Patient Reports</h2>
      {docsByPatient.map(p => (
        <PatientSection key={p.umiId}>
          <FaUser style={{marginRight:".35em", color:"#1373A9"}} />
          <strong>{p.name}</strong> <Id>({p.umiId})</Id>
          <ReportsRow>
            {p.reports.map(doc => (
              <ReportThumb key={doc.id} onClick={() => setReportModal(doc)}>
                <FaFilePdf size={28} style={{margin:"0 .8em 0 0", color:"#e54b4b"}} />
                {doc.name} <FaEye style={{marginLeft:"auto"}} />
              </ReportThumb>
            ))}
          </ReportsRow>
        </PatientSection>
      ))}
      <Modal
        isOpen={!!reportModal}
        onRequestClose={() => setReportModal(null)}
        style={{
          content: { maxWidth:"760px", margin:"auto", padding:"1.5em", background:"#fff", borderRadius:"10px"},
          overlay: { backgroundColor:"rgba(38,55,96,0.33)" }
        }}
      >
        <ModalToolbar>
          <FaTimes onClick={()=>setReportModal(null)} size={22} style={{cursor:"pointer", color:"#14387e"}} />
          <span style={{ fontWeight:"bold", marginLeft:".5em", fontSize:"1.15em" }}>{reportModal && reportModal.name}</span>
        </ModalToolbar>
        <iframe
          src={reportModal && reportModal.url}
          title={reportModal && reportModal.name}
          style={{ width: "100%", height: "67vh", border: "none", marginTop:"1em" }}
        />
      </Modal>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const PatientSection = styled.div`margin-bottom:1.4em;`;
const Id = styled.span`font-size:.97em;color:#888;margin-left:.4em;`;
const ReportsRow = styled.div`display:flex;flex-wrap:wrap;gap:.8em;margin-top:.6em;`;
const ReportThumb = styled.div`
  background:#f7f6e1; color:#b3681d; border-radius:9px; padding:.85em 1.5em; font-size:1.03em; font-weight:500;
  display:flex;align-items:center;gap:.5em;cursor:pointer;transition:.12s box-shadow;
  border:2px solid #c4af4697;
  &:hover{background:#f4ead0;box-shadow:0 2px 12px #dae0c870;}
`;
const ModalToolbar = styled.div`display:flex;align-items:center;gap:.8em;margin-bottom:.3em;`;
