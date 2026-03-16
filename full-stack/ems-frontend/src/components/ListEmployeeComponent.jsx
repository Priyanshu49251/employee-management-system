import React, { use, useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigate=useNavigate();

  useEffect(() => {
   getAllEmployees();
  }, []);

  function getAllEmployees(){
     listEmployees().then((response) => {
      setEmployees(response.data);
    }).catch((error) => {
      console.log(error);
    });
  }

  function addNewEmployee(){
    navigate('/add-employee');
  }

  function updateEmployee(id){
    navigate(`/edit-employee/${id}`);
  }

  function removeEmployee(id){

    deleteEmployee(id).then((response)=>{
      console.log(response.data);
      getAllEmployees();
      // setEmployees(employees.filter(employee=>employee.id!==id));
    }).catch((error)=>{
      console.log(error);
    });
  }



  return (
    <div
      className="container py-0"
      style={{ minHeight: "calc(100vh - 100px)" }}
    >
      <div className="mx-auto" style={{ maxWidth: "1000px" }}>
        <h2 className="text-center text-primary mb-4 mt-5 fw-bold">
          Employees List
        </h2>
        <div className="d-flex justify-content-start mb-2">
          <button className="btn btn-primary btn-sm shadow-sm rounded-3 fw-bold" onClick={addNewEmployee}>
            Add Employee
          </button>
        </div>
        <div className="table-responsive rounded-3 shadow overflow-hidden">
          <table className="table table-hover table-borderless mb-0">
            <thead className="table-dark">
              <tr>
                <th>Employee ID</th>
                <th>Employee First Name</th>
                <th>Employee Last Name</th>
                <th>Employee Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.firstName}</td>
                  <td>{employee.lastName}</td>
                  <td>{employee.email}</td>
                  <td><button className="btn btn-primary btn-sm rounded-3 shadow-sm" onClick={()=>updateEmployee(employee.id)}>Update</button> 
                  &nbsp;<button className="btn btn-danger btn-sm rounded-3 shadow-sm" onClick={()=>removeEmployee(employee.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListEmployeeComponent;
