import React from "react";
import ReceptionDashboard from "./ReceptionDashboard";
import DoctorDashboard from "./DoctorDashboard";
import NurseDashboard from "./NurseDashboard";
import PharmacyDashboard from "./PharmacyDashboard";
import InsuranceDashboard from "./InsuranceDashboard";
import AdminDashboard from "./AdminDashboard";
import PropTypes from "prop-types";
import NewRegistration from "../pages/NewRegistration";
import AdmitPatient from "../pages/AdmitPatient";
import BedManagement from "../pages/BedManagement";
import Appointments from "../pages/Appointments";
import InsuranceRequests from "../pages/InsuranceRequests";

import DoctorPatients from "../pages/DoctorPatients";
import DoctorReports from "../pages/DoctorReports";
import DoctorPrescriptions from "../pages/DoctorPrescriptions";
import DoctorOrders from "../pages/DoctorOrders";

import NursePatients from "../pages/NursePatients";
import NurseRounds from "../pages/NurseRounds";
import NurseTasks from "../pages/NurseTasks";
import NurseMeds from "../pages/NurseMeds";
import NurseLogs from "../pages/NurseLogs";

import PharmacyPrescriptions from "../pages/PharmacyPrescriptions";
import PharmacyStock from "../pages/PharmacyStocks";
import PharmacyRequests from "../pages/PharmacyRequest";
import PharmacyReturns from "../pages/PharmacyReturns";
import PharmacyReports from "../pages/PharmacyReports";
import InsuranceClaims from "../pages/InsuranceClaims";
import InsuranceApproved from "../pages/InsuranceApproved";
import InsuranceRejected from "../pages/InsuranceRejected";
import InsurancePolicies from "../pages/InsurancePolicies";
import InsuranceReports from "../pages/InsuranceReports";

function MainPanel({ role, section }) {
  if (role === "reception") {
    switch (section) {
      case "New Registration": return <NewRegistration />;
      case "Admit Patient":    return <AdmitPatient/>;
      case "Bed Management":   return <BedManagement/>;
      case "Insurance Requests": return <InsuranceRequests/>;
      case "Appointments": return <Appointments/>;

      case "Dashboard":
      default:                 return <ReceptionDashboard />;
    }
  }
   if (role === "doctor") {
    switch (section) {
        case "Today’s Appointments": return <Appointments />;
      case "Patients":             return <DoctorPatients />;
      case "Past Reports":         return <DoctorReports />;
      case "Prescriptions":        return <DoctorPrescriptions />;
      case "Orders":               return <DoctorOrders />;
      
      default:                     return <DoctorDashboard />;
    }
  }
  if (role === "nurse") {
  switch(section) {
    case "Admitted Patients": return <NursePatients />;
    case "Rounds":            return <NurseRounds />;
    case "Tasks":             return <NurseTasks />;
    case "Medication Admin":  return <NurseMeds />;
    
    case "Logs":              return <NurseLogs/>;
    default:                  return <NursePatients />;
  }
}
if (role === "pharmacy") {
  switch(section) {
    case "Pending Prescriptions": return <PharmacyPrescriptions />;
    case "Stock":                 return <PharmacyStock />;
    case "Requests":              return <PharmacyRequests />;
    case "Returns":               return <PharmacyReturns />;
    case "Reports":               return <PharmacyReports />;
    default:                      return <PharmacyPrescriptions />;
  }
}
if (role === "insurance") {
  switch(section) {
    case "Pending Claims": return <InsuranceClaims/>;
    case "Approved":       return <InsuranceApproved/>;
    case "Rejected":       return <InsuranceRejected/>;
    case "Policies":       return <InsurancePolicies/>;
    case "Reports":        return <InsuranceReports/>;
    default:               return <InsuranceClaims/>;
  }
}
  switch (role) {
    case "reception": return <ReceptionDashboard section={section}/>;
    case "doctor": return <DoctorDashboard section={section}/>;
    case "nurse": return <NurseDashboard section={section}/>;
    case "pharmacy": return <PharmacyDashboard section={section}/>;
    case "insurance": return <InsuranceDashboard section={section}/>;
    case "admin": return <AdminDashboard section={section}/>;
    default: return <div />;
  }
  
}
MainPanel.propTypes = { role: PropTypes.string, section: PropTypes.string }
export default MainPanel;
