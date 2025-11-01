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
  },
  // You can add more mock patients here for demo
];

export default function NewRegistration({ onSubmit }) {
  const [form, setForm] = useState({
    umiId: "",
    name: "",
    dob: "",
    gender: "",
    contact: "",
    address: "",
    emergencyContact: "",
    insuranceProviderId: "",
    insurancePolicyNumber: "",
  });

  const [autoFillMessage, setAutoFillMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleUMIblur() {
    const found = mockPatients.find(p => p.umiId === form.umiId.trim());
    if (found) {
      setForm({
        umiId: found.umiId,
        name: found.name,
        dob: found.dob,
        gender: found.gender,
        contact: found.contact,
        address: found.address,
        emergencyContact: found.emergencyContact,
        insuranceProviderId: found.insurance.providerId,
        insurancePolicyNumber: found.insurance.policyNumber,
      });
      setAutoFillMessage("Patient details loaded from UMI ID.");
    } else {
      setAutoFillMessage("No patient found with this UMI ID. Please fill details.");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if(onSubmit) onSubmit(form);
    alert("Patient registered:\n" + JSON.stringify(form, null, 2));
    // Optionally reset form here
  }

  return (
    <FormWrap onSubmit={handleSubmit}>
      <h2>New Patient Registration</h2>
      <InputRow>
        <label>
          UMI ID
          <input
            type="text"
            name="umiId"
            value={form.umiId}
            onChange={handleChange}
            onBlur={handleUMIblur}
            placeholder="Enter or scan UMI ID"
            autoFocus
          />
        </label>
      </InputRow>
      {autoFillMessage && <AutoFill>{autoFillMessage}</AutoFill>}
      <InputRow>
        <label>
          Name
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          DOB
          <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
        </label>
        <label>
          Gender
          <select name="gender" value={form.gender} onChange={handleChange} required>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </label>
      </InputRow>
      <InputRow>
        <label>
          Contact
          <input type="text" name="contact" value={form.contact} onChange={handleChange} required />
        </label>
        <label>
          Emergency Contact
          <input type="text" name="emergencyContact" value={form.emergencyContact} onChange={handleChange} required />
        </label>
      </InputRow>
      <InputRow>
        <label>
          Address
          <input type="text" name="address" value={form.address} onChange={handleChange} required />
        </label>
      </InputRow>
      <SectionLabel>Insurance Details (if any)</SectionLabel>
      <InputRow>
        <label>
          Provider
          <input
            type="text"
            name="insuranceProviderId"
            value={form.insuranceProviderId}
            onChange={handleChange}
          />
        </label>
        <label>
          Policy Number
          <input
            type="text"
            name="insurancePolicyNumber"
            value={form.insurancePolicyNumber}
            onChange={handleChange}
          />
        </label>
      </InputRow>
      <ButtonRow>
        <button type="submit">Register Patient</button>
      </ButtonRow>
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
