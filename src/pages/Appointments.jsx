import React from "react";
import styled from "@emotion/styled";
import { FaUserMd, FaClock, FaCalendarAlt } from "react-icons/fa";

// Example schedule mock (room/section by doctor)
const doctorRooms = [
  {
    doctor: "Dr. Shah",
    avatar: "🧑‍⚕️",
    specialization: "Orthopedic",
    room: "Room 101",
    color: "#1373A9",
    appointments: [
      { patient: "Amit Singh", umiId: "UMI20250101", time: "10:15", status: "Waiting" },
      { patient: "Rahul Dev", umiId: "UMI20250111", time: "10:40", status: "With Doctor" },
    ],
  },
  {
    doctor: "Dr. Khan",
    avatar: "👩‍⚕️",
    specialization: "Cardiology",
    room: "Room 102",
    color: "#b84d7c",
    appointments: [
      { patient: "Sunita Rao", umiId: "UMI20250102", time: "10:30", status: "Waiting" },
      { patient: "Vikas Kumar", umiId: "UMI20250112", time: "11:00", status: "Waiting" },
    ],
  },
  {
    doctor: "Dr. Rathi",
    avatar: "🩺",
    specialization: "Pediatrics",
    room: "Room 103",
    color: "#c4af46",
    appointments: [
      { patient: "Meena Singh", umiId: "UMI20250113", time: "11:15", status: "With Doctor" },
    ],
  },
];

export default function Appointments() {
  return (
    <PageWrap>
      <h2><FaCalendarAlt /> Appointments Management</h2>
      <RoomsGrid>
        {doctorRooms.map(room => (
          <RoomCard key={room.room} style={{ borderColor: room.color + "77" }}>
            <DocHeader style={{ color: room.color }}>
              <span style={{ fontSize: "1.8em", marginRight: ".45em" }}>{room.avatar}</span>
              <div>
                <strong>{room.doctor}</strong> <Spec>({room.specialization})</Spec>
                <div style={{ fontWeight: 500, fontSize: ".97em", color: "#222", marginTop: ".06em" }}>
                  <FaUserMd style={{ verticalAlign: "-2px" }} /> {room.room}
                </div>
              </div>
            </DocHeader>
            <AptList>
              {room.appointments.length === 0 ? (
                <NoApt>No appointments</NoApt>
              ) : (
                room.appointments.map(apt => (
                  <Apt key={apt.patient + apt.time} $status={apt.status}>
                    <FaClock style={{ marginRight: ".4em", opacity: ".7" }} />
                    <Time>{apt.time}</Time>
                    <PatientBlock>
                      <PatName>{apt.patient}</PatName>
                      <PatId>({apt.umiId})</PatId>
                    </PatientBlock>
                    <AptStatus $status={apt.status}>{apt.status}</AptStatus>
                  </Apt>
                ))
              )}
            </AptList>
          </RoomCard>
        ))}
      </RoomsGrid>
    </PageWrap>
  );
}

const PageWrap = styled.div`
  padding:2em 2.8em; background:#f7fafc; min-height:80vh;
  h2 { color:#14387e; font-weight:700; font-size:1.45em; display:flex;align-items:center;gap:.4em; }
`;

const RoomsGrid = styled.div`
  display:flex; gap:2.5em; flex-wrap:wrap;
`;

const RoomCard = styled.div`
  background:#fff; border-radius:13px; box-shadow:0 2px 12px #e8eefb79;
  border:2.5px solid #14387e22; min-width:260px; padding:1.2em 1.5em 1.2em 1.2em;
  display: flex; flex-direction: column; gap:1em;
`;

const DocHeader = styled.div`
  display:flex; align-items:center; gap:.7em; font-size:1.07em; margin-bottom:.35em;
`;

const Spec = styled.span`font-size:.97em; color:#888; margin-left:.4em;`;
const AptList = styled.div`display:flex; flex-direction:column; gap:.5em; margin-top:.3em;`;
const NoApt = styled.div`color:#999; font-size:1.08em; text-align:center; padding:1.8em 0;`;
const Apt = styled.div`
  display:flex; align-items:center; gap:.9em; background:#f6f9fc;
  border-radius:8px; padding:.59em 1.05em; box-shadow:0 1px 4px #8fbdea19;
  border-left:6px solid
    ${({$status}) => $status === "Waiting" ? "#e54b4b44"
                   : $status === "With Doctor" ? "#f8b02699"
                   : "#aeda7a"};
`;

const Time = styled.span`font-weight:700;font-size:1.1em;color:#14387e;width:52px;`;
const PatientBlock = styled.span`display:flex;flex-direction:column;flex:1;`;
const PatName = styled.span`color:#154170;font-weight:500;`;
const PatId = styled.span`font-size:.93em; color:#999;`;
const AptStatus = styled.span`
  background:${({$status}) => $status === "Waiting" ? "#e54b4b22"
                           : $status === "With Doctor" ? "#f8b02644"
                           : "#aeda7a44"};
  color:${({$status}) => $status === "Waiting" ? "#e54b4b"
                       : $status === "With Doctor" ? "#b38600"
                       : "#187928"};
  border-radius:5px; font-weight:600; padding:.17em .75em; font-size:.98em;
`;
