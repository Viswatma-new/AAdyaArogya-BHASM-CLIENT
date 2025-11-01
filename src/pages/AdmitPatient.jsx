import React, { useState } from "react";
import styled from "@emotion/styled";

const mockPatients = [
  {
    umiId: "UMI20250101",
    name: "Amit Singh",
    dob: "1984-04-10",
    gender: "Male",
    contact: "9876543210",
    address: "JJ Road, Mumbai",
    emergencyContact: "S Singh 9080765431",
    insurance: { providerId: "StarHealth", policyNumber: "XJHS8480" },
    admitted: false,
  }
];

const mockBeds = [
  { bedId: "101", ward: "General", room: "1A", occupied: false },
  { bedId: "102", ward: "General", room: "1A", occupied: false },
];

export default function AdmitPatient({ onSubmit }) {
  const [umiId, setUmiId] = useState("");
  const [patient, setPatient] = useState(null);
  const [admitForm, setAdmitForm] = useState({
    ward: "",
    room: "",
    bedId: "",
    expectedStay: "",
    requireDoctorApproval: false,
  });
  const [message, setMessage] = useState("");

  function handleUMIBlur() {
    const found = mockPatients.find(p => p.umiId === umiId.trim());
    if (found) {
      setPatient(found);
      setMessage("Patient details loaded.");
    } else {
      setPatient(null);
      setMessage("No patient found with this UMI ID.");
    }
  }

  function handleChange(e) {
    setAdmitForm({ ...admitForm, [e.target.name]: e.target.value });
  }

  function handleCheckbox(e) {
    setAdmitForm({ ...admitForm, requireDoctorApproval: e.target.checked });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (onSubmit) onSubmit({ umiId, ...admitForm });
    alert("Admit request:\n" + JSON.stringify({ umiId, ...admitForm }, null, 2));
  }

  return (
    <FormWrap onSubmit={handleSubmit}>
      <h2>Admit Patient</h2>
      <InputRow>
        <label>
          UMI ID
          <input
            type="text"
            value={umiId}
            onChange={e => setUmiId(e.target.value)}
            onBlur={handleUMIBlur}
            placeholder="Enter UMI ID"
            autoFocus
          />
        </label>
      </InputRow>
      {message && <AutoFill>{message}</AutoFill>}
      {patient && (
        <>
          <SectionLabel>Patient Details</SectionLabel>
          <InputRow>
            <label>
              Name
              <input type="text" value={patient.name} readOnly />
            </label>
            <label>
              DOB
              <input type="date" value={patient.dob} readOnly />
            </label>
            <label>
              Gender
              <input type="text" value={patient.gender} readOnly />
            </label>
          </InputRow>
          <InputRow>
            <label>
              Contact
              <input type="text" value={patient.contact} readOnly />
            </label>
            <label>
              Emergency Contact
              <input type="text" value={patient.emergencyContact} readOnly />
            </label>
          </InputRow>
          <InputRow>
            <label>
              Insurance Provider
              <input type="text" value={patient.insurance.providerId} readOnly />
            </label>
            <label>
              Policy Number
              <input type="text" value={patient.insurance.policyNumber} readOnly />
            </label>
          </InputRow>
          <SectionLabel>Admit Info</SectionLabel>
          <InputRow>
            <label>
              Ward
              <select name="ward" value={admitForm.ward} onChange={handleChange} required>
                <option value="">Select Ward</option>
                <option>General</option>
                <option>ICU</option>
                <option>Pediatrics</option>
              </select>
            </label>
            <label>
              Room
              <input type="text" name="room" value={admitForm.room} onChange={handleChange} required placeholder="Room number" />
            </label>
            <label>
              Bed
              <select name="bedId" value={admitForm.bedId} onChange={handleChange} required>
                <option value="">Select Bed</option>
                {mockBeds.filter(b => !b.occupied).map(b => (
                  <option key={b.bedId} value={b.bedId}>{b.bedId} ({b.ward}, {b.room})</option>
                ))}
              </select>
            </label>
          </InputRow>
          <InputRow>
            <label>
              Expected Stay (days)
              <input type="number" name="expectedStay" value={admitForm.expectedStay} onChange={handleChange} required min="1" />
            </label>
            <label>
              <input type="checkbox" checked={admitForm.requireDoctorApproval} onChange={handleCheckbox} />
              Require doctor approval
            </label>
          </InputRow>
          <ButtonRow>
            <button type="submit">Admit Patient</button>
          </ButtonRow>
        </>
      )}
    </FormWrap>
  );
}

const FormWrap = styled.form`
  background:#fff; border-radius:13px; box-shadow:0 2px 14px #e8eefb73;
  padding:2em 3em; max-width:540px; margin:0 auto; display:flex; flex-direction:column; gap:1.2em;
  h2 { margin-bottom: .7em; color:#14387e; }
`;
const InputRow = styled.div`
  display: flex; gap:1.25em; margin: .5em 0;
  label { display:flex; flex-direction:column; font-weight:500; font-size:.98em; color:#16335a; min-width:120px;}
  input,select {
    font-size:1.08em; border:1.6px solid #d5def2;
    background:#f7fafc; border-radius:6px; padding:.46em .8em; margin-top:.22em;
    transition: border .14s; outline:none;
    &:focus { border-color: #14387e; }
  }
  input[type="checkbox"] { margin-right:.6em; }
`;
const SectionLabel = styled.div`
  font-weight:600; margin:.8em 0 .1em 0;color:#1373A9;
`;
const ButtonRow = styled.div`
  margin-top:1.2em; display:flex; justify-content:flex-end;
  button {
    background: #14387e; color: #fff; border:none; border-radius:7px;
    padding: .87em 1.6em; font-size:1.1em; font-weight:600; letter-spacing:.01em; cursor:pointer; transition:.18s background;
    &:hover { background:#1373A9;}
  }
`;
const AutoFill = styled.div`
  color: #1373A9; font-size:.99em; margin-bottom: .1em;
`;
