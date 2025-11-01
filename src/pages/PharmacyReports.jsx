import React from "react";
import styled from "@emotion/styled";
import { FaClipboardList } from "react-icons/fa";

const reports = [
  { name: "Jan 2025 Dispense Log", type: "Dispense", date: "2025-02-01" },
  { name: "Controlled Drugs Audit", type: "Audit", date: "2025-01-29" }
];

export default function PharmacyReports() {
  return (
    <PageWrap>
      <h2><FaClipboardList /> Pharmacy Reports</h2>
      <ReportList>
        {reports.map((r,i) => (
          <ReportCard key={i}>
            <ReportName>{r.name}</ReportName>
            <Type>{r.type}</Type>
            <Date>{r.date}</Date>
          </ReportCard>
        ))}
      </ReportList>
    </PageWrap>
  );
}

const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const ReportList = styled.div`display:flex;flex-wrap:wrap;gap:1.1em;`;
const ReportCard = styled.div`background:#fff;padding:1em 1.4em;border-radius:10px;box-shadow:0 2px 10px #e8eefb77; min-width:210px;display:flex;flex-direction:column;gap:.19em;`;
const ReportName = styled.span`color:#14387e;font-weight:600;`;
const Type = styled.span`color:#1373A9;font-weight:500; font-size:.96em;`;
const Date = styled.span`color:#888;font-size:.93em;`;
