import React from "react";
import styled from "@emotion/styled";
import { FaListCheck } from "react-icons/fa6";

const tasks = [
  { desc: "Administer insulin (Amit Singh)", due: "10:00", status: "Pending" },
  { desc: "Change IV fluids (Sunita Rao)", due: "10:30", status: "Done" },
  { desc: "Change dressing (Ashok Mehta)", due: "11:00", status: "Pending" },
];

export default function NurseTasks() {
  return (
    <PageWrap>
      <h2><FaListCheck /> Task List</h2>
      <TaskList>
        {tasks.map((t,i) => (
          <TaskCard key={i} $done={t.status==="Done"}>
            <strong>{t.desc}</strong>
            <div>
              <Due>{t.due}</Due>
              <StatusBadge $done={t.status==="Done"}>
                {t.status}
              </StatusBadge>
            </div>
          </TaskCard>
        ))}
      </TaskList>
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const TaskList = styled.div`display:flex;flex-wrap:wrap;gap:1.1em;`;
const TaskCard = styled.div`
  background:#fff;padding:1.2em 1.4em;border-radius:10px;box-shadow:0 2px 10px #e8eefb77;min-width:245px;
  border-left:7px solid ${({$done}) => $done ? "#72c47d" : "#b88a24"};
  display:flex; flex-direction:column; gap:.43em; font-size:1.07em;
`;
const Due = styled.span`font-size:.99em;color:#888;margin-right:1.1em;`;
const StatusBadge = styled.span`
  background:${({$done})=>$done?"#e6f4ea":"#fdeac9"};
  color:${({$done})=>$done?"#187928":"#98710e"};
  font-weight:600;font-size:1em;padding:.18em .76em;border-radius:6px;margin-left:.65em;
`;
