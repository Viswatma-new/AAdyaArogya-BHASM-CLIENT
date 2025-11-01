import React from "react";
import styled from "@emotion/styled";
import { FaBoxes } from "react-icons/fa";

const stock = [
  { drug: "Paracetamol", qty: 320, threshold: 50, unit: "tabs" },
  { drug: "Metformin", qty: 16, threshold: 25, unit: "tabs" },
  { drug: "Ibuprofen", qty: 88, threshold: 50, unit: "tabs" },
];

export default function PharmacyStock() {
  return (
    <PageWrap>
      <h2><FaBoxes /> Pharmacy Stock</h2>
      <Table>
        <thead>
          <tr>
            <th>Drug</th><th>Quantity</th><th>Unit</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {stock.map(drug => (
            <tr key={drug.drug}>
              <td>{drug.drug}</td>
              <td>{drug.qty}</td>
              <td>{drug.unit}</td>
              <td>
                <StockBadge $low={drug.qty < drug.threshold}>
                  {drug.qty < drug.threshold ? "Low" : "OK"}
                </StockBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </PageWrap>
  );
}

const PageWrap = styled.div`padding:2em 2.8em; background:#f7fafc; min-height:75vh; h2 { color:#1373A9; font-weight:700; display:flex;align-items:center;gap:.4em; margin-bottom:1.2em;} `;
const Table = styled.table`width:100%; border-collapse:collapse; th,td{padding:.7em 1em; border-bottom:1px solid #e8eefb; font-size:1em;} th{color:#3c537b;}`;
const StockBadge = styled.span`
  background:${({$low})=>$low?"#e54b4b22":"#aeda7a44"};
  color:${({$low})=>$low?"#e54b4b":"#187928"};
  font-weight:600; border-radius:6px; padding:.13em .7em; font-size:.98em;
`;
