import React, { useState } from "react";
import styled from "@emotion/styled";
import { FaUserMd, FaKey } from "react-icons/fa";
import PropTypes from "prop-types";

const ROLES = [
  { label: "Reception", value: "reception" },
  { label: "Doctor", value: "doctor" },
  { label: "Nurse", value: "nurse" },
  { label: "Pharmacy", value: "pharmacy" },
  { label: "Insurance", value: "insurance" },
  { label: "Admin", value: "admin" },
];

function LoginPage({ onLogin }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: ROLES[0].value,
  });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("All fields required");
      return;
    }
    // Simulate success
    onLogin({
      _id: "u1",
      name: form.email.split("@")[0],
      email: form.email,
      role: form.role,
      hospitalId: "h1",
      profileMeta: {},
    });
  }

  return (
    <Bg>
      <Card>
        <h2>AdyaArogya Bhasm Login</h2>
        <form onSubmit={handleSubmit}>
          <InputWrap>
            <FaUserMd />
            <input
              required
              autoFocus
              type="email"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </InputWrap>
          <InputWrap>
            <FaKey />
            <input
              required
              type="password"
              placeholder="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
          </InputWrap>
          <select name="role" value={form.role} onChange={handleChange}>
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
          {error && <Error>{error}</Error>}
          <button type="submit">Login</button>
        </form>
      </Card>
    </Bg>
  );
}
LoginPage.propTypes = { onLogin: PropTypes.func.isRequired };

export default LoginPage;

// Styled Components
const Bg = styled.div`
  min-height:100vh; width:100vw; display:flex; align-items:center; justify-content:center; background: linear-gradient(120deg,#14387e22 70%,#1373A922);
`;
const Card = styled.div`
  background:#fff; padding:2.6em 3.2em; border-radius:18px; min-width:340px;
  box-shadow:0 8px 48px #14274933;
  display:flex; flex-direction:column; gap:.8em;
  >h2 { margin:0 0 12px 0; color:${({theme})=>theme.colors.primary}; }
  >form { display:flex; flex-direction:column; gap:1em; }
  button {
    background: ${({theme})=>theme.colors.primary};
    color:#fff; border:none; border-radius:8px; padding:.7em 1.2em; font-weight:500; font-size:1.1em; cursor:pointer; transition:.18s background;
    &:hover { background: ${({theme})=>theme.colors.accent}; }
  }
  select,input { font-size:1em; outline:none; }
`;
const InputWrap = styled.label`
  display:flex; align-items:center; gap:.5em;
  background:#f0f3f8; border-radius:7px; padding:.5em 1em;
  input { border:none; background:none; width:100%; padding:.7em 0; }
  svg { color:${({theme})=>theme.colors.primary}; }
`;
const Error = styled.div`
  color:${({theme})=>theme.colors.danger}; margin-bottom:.2em; font-size:.96em;
`;
