import { useContext } from "react";
import EmployeeContext from "./EmployeeContext";

export default function useEmployees() {
  return useContext(EmployeeContext);
}
