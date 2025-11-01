import React, { useState } from "react";
import styled from "@emotion/styled";
import { FaFileMedical, FaUser, FaCheckCircle, FaTimesCircle, FaPaperclip } from "react-icons/fa";

// Mock requests
const initialRequests = [
  {
    id: "CL2023",
    patient: "Amit Singh",
    umiId: "UMI20250101",
    service: "Surgery, Admit",
    amount: 30000,
    status: "Pending",
    documents: ["bill-UMI20250101.pdf", "surgery-report.jpg"]
  },
  {
    id: "CL2024",
    patient: "Sunita Rao",
    umiId: "UMI20250102",
    service: "Lab + OPD",
    amount: 9100,
    status: "Pending",
    documents: []
  },
];

// Fake uploader for demo
function uploadDocument(id, docName, setRequests) {
  setRequests(prev =>
    prev.map(r =>
      r.id === id ? { ...r, documents: [...r.documents, docName] } : r
    )
  );
}

export default function InsuranceRequests() {
  const [requests, setRequests] = useState(initialRequests);

  function approve(id) {
    setRequests(rqs => rqs.map(r => r.id === id ? { ...r, status: "Approved" } : r));
  }
  function reject(id) {
    setRequests(rqs => rqs.map(r => r.id === id ? { ...r, status: "Rejected" } : r));
  }

  function handleUpload(id) {
    const docName = prompt("Enter uploaded file name:");
    if (docName) uploadDocument(id, docName, setRequests);
  }

  return (
    <PageWrap>
      <h2><FaFileMedical /> Insurance Requests</h2>
      <CardsWrap>
        {requests.map(r => (
          <ReqCard key={r.id} $status={r.status}>
            <ReqHeader>
              <span>
                <FaUser style={{ marginRight: ".25em", color: "#1373A9" }} />
                <strong>{r.patient}</strong> ({r.umiId})
              </span>
              <StatusBadge $status={r.status}>{r.status}</StatusBadge>
            </ReqHeader>
            <div>
              <Label>Service:</Label> <Service>{r.service}</Service>
            </div>
            <div>
              <Label>Amount:</Label> <Amount>₹{r.amount}</Amount>
            </div>
            <DocsRow>
              <Label>Documents:</Label>
              {r.documents.length === 0
                ? <NoDoc>None</NoDoc>
                : r.documents.map(doc => (
                    <DocChip key={doc}><FaPaperclip /> {doc}</DocChip>
                  ))
              }
              <UploadBtn type="button" onClick={() => handleUpload(r.id)}>
                <FaPaperclip /> Add Document
              </UploadBtn>
            </DocsRow>
            <ActionBar>
              <ApproveBtn type="button" disabled={r.status !== "Pending"} onClick={() => approve(r.id)}>
                <FaCheckCircle /> Approve
              </ApproveBtn>
              <RejectBtn type="button" disabled={r.status !== "Pending"} onClick={() => reject(r.id)}>
                <FaTimesCircle /> Reject
              </RejectBtn>
            </ActionBar>
          </ReqCard>
        ))}
      </CardsWrap>
    </PageWrap>
  );
}

const PageWrap = styled.div`
  padding:2em 3em; min-height:82vh; background:#f7fafc;
  h2 { color:#14387e; font-weight:700; font-size:1.41em; display:flex;align-items:center;gap:.4em; }
`;
const CardsWrap = styled.div`
  display:flex; flex-wrap:wrap; gap:2em; margin-top:.7em;
`;
const ReqCard = styled.div`
  background:#fff; border-radius:12px; box-shadow:0 2px 14px #e8eefb73;
  border-left:6px solid ${({$status}) => $status==="Pending"? "#1373A9"
                                           : $status==="Approved"? "#67c686"
                                           : "#e54b4b"};
  min-width:320px; max-width:360px; padding:1.5em 2em; display:flex;flex-direction:column; gap:.8em;
`;
const ReqHeader = styled.div`
  display:flex; justify-content:space-between; align-items:center; font-size:1.07em;
`;
const StatusBadge = styled.span`
  padding:.2em .8em; font-weight:600; border-radius:6px; font-size:1em;
  background:${({$status}) => $status==="Pending"? "#d4e0f7"
                                : $status==="Approved"? "#e7f0e2"
                                : "#fae0e0"};
  color:${({$status}) => $status==="Pending"? "#1373A9"
                              : $status==="Approved"? "#187928"
                              : "#e54b4b"};
`;
const Label = styled.span`font-weight:600;color:#456;min-width:72px;display:inline-block;`;
const Service = styled.span`color:#1373A9; font-weight:500;`;
const Amount = styled.span`font-weight:700;color:#14387e;`;
const DocsRow = styled.div`
  display:flex;align-items:center;gap:.7em;margin-top:.15em;margin-bottom:.1em;
`;
const DocChip = styled.span`
  background:#f2f6fa;border-radius:9px;padding:.1em .8em;color:#1373A9;
  font-size:.99em;display:inline-flex;align-items:center;gap:.32em;
  font-weight:500;border:1px solid #d7e9f7;
`;
const UploadBtn = styled.button`
  background:none;border:none;color:#1373A9;font-size:.97em;cursor:pointer;
  display:inline-flex;align-items:center;gap:.32em;
  font-weight:500;text-decoration:underline;
  &:hover {color:#214081;}
`;
const NoDoc = styled.span`color:#bbb; font-size:.97em; font-style:italic; margin-right:.8em;`;
const ActionBar = styled.div`
  display:flex;gap:1.2em;justify-content:flex-end;margin-top:1.3em;
`;
const ApproveBtn = styled.button`
  background:#67c686;border:none;color:#fff;padding:.55em 1.3em;border-radius:8px;font-size:1.07em;font-weight:600;cursor:pointer;
  display:flex;align-items:center;gap:.45em;box-shadow:0 2px 8px #8fbdea19;
  &:disabled {opacity:.55;cursor:default;}
  &:hover:enabled {background:#2e9e51;}
`;
const RejectBtn = styled.button`
  background:#e54b4b;border:none;color:#fff;padding:.55em 1.3em;border-radius:8px;font-size:1.07em;font-weight:600;cursor:pointer;
  display:flex;align-items:center;gap:.45em;box-shadow:0 2px 8px #8fbdea19;
  &:disabled {opacity:.55;cursor:default;}
  &:hover:enabled {background:#d32727;}
`;
