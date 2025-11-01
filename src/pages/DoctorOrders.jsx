import React from "react";
import styled from "@emotion/styled";
import { FaVial, FaMicroscope, FaUser } from "react-icons/fa";

const ordersByPatient = [
  {
    name: "Amit Singh", umiId: "UMI20250101",
    orders: [
      { date: "2025-11-01", type: "Lab", detail: "CBC" },
      { date: "2025-11-01", type: "Imaging", detail: "X-Ray Chest" },
    ]
  },
  {
    name: "Sunita Rao", umiId: "UMI20250102",
    orders: [
      { date: "2025-10-14", type: "Lab", detail: "Blood Glucose" }
    ]
  }
];

export default function DoctorOrders() {
  return (
    <PageWrap>
      <h2><FaMicroscope /> Orders Placed</h2>
      {ordersByPatient.map(p => (
        <PatientSection key={p.umiId}>
          <FaUser style={{marginRight:".35em", color:"#1373A9"}} />
          <strong>{p.name}</strong> <Id>({p.umiId})</Id>
          <OrderList>
            {p.orders.map((o,i) => (
              <OrderItem key={i}>
                <OrderDate>{o.date}</OrderDate>
                <OrderType>{o.type === "Lab" ? <FaVial style={{marginRight:".2em",color:"#1373A9"}} /> : <FaMicroscope style={{marginRight:".2em",color:"#b84d7c"}} />}</OrderType>
                <OrderDetail>{o.detail}</OrderDetail>
              </OrderItem>
            ))}
          </OrderList>
        </PatientSection>
      ))}
    </PageWrap>
  );
}
const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#14387e; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const PatientSection = styled.div`margin-bottom:1.4em;`;
const Id = styled.span`font-size:.97em;color:#888;margin-left:.4em;`;
const OrderList = styled.div`margin-top:.7em;display:flex;flex-direction:column;gap:.65em;`;
const OrderItem = styled.div`display:flex;align-items:center;gap:.7em;background:#f6f9fc;padding:.7em 1.3em;border-radius:7px;box-shadow:0 1px 4px #b7d7eb2f; font-weight:500;`;
const OrderDate = styled.span`color:#1373A9;font-weight:600;min-width:90px;`;
const OrderType = styled.span``;
const OrderDetail = styled.span`color:#555;`;
