import React, { useEffect } from "react";
import { createEmployee, getEmployeeById, updateEmployee} from "../services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {
    const [firstName, setFirstName] = React.useState("");
    const [lastName, setLastName] = React.useState("");
    const [email, setEmail] = React.useState("");

    const [errors, setErrors] = React.useState({
        firstName: "",
        lastName: "",
        email: "",
    });

    const navigator = useNavigate();
    const { id } = useParams();
    // const HandleEmail=(e)=>setEmail(e.target.value);

    useEffect(() => {
        if (id) {
            getEmployeeById(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch((error) => {
                console.log(error);
            });
        }
    }, [id]);

    function SaveOrUpdateEmployee(e) {
        e.preventDefault();

        if (validateForm()) {
            const employee = { firstName, lastName, email };
            console.log(employee);

            if (id) {
                updateEmployee(id, employee).then((response) => {
                    console.log(response.data);
                    navigator("/employees");
                }).catch((error) => {
                    console.log(error);
                });
            } else {
                createEmployee(employee).then((response) => {
                    console.log(response.data);
                    navigator("/employees");
                }).catch((error) => {
                    console.log(error);
                });
            }
        }
    }

    function validateForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        if (firstName.trim()) {
            errorsCopy.firstName = "";
        } else {
            errorsCopy.firstName = "First name is required";
            valid = false;
        }

        if (lastName.trim()) {
            errorsCopy.lastName = "";
        } else {
            errorsCopy.lastName = "Last name is required";
            valid = false;
        }

        if (email.trim()) {
            errorsCopy.email = "";
        } else {
            errorsCopy.email = "Email is required";
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function pageTitle() {
        if (id) {
            return <h3 className="mb-0 fw-bold">Update Employee</h3>;
        } else {
            return <h3 className="mb-0 fw-bold">Add New Employee</h3>;
        }
    }

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                        <div className="card-header bg-primary text-white text-center py-4 rounded-3">
                            {pageTitle()}
                        </div>
                        <div className="card-body p-4 ">
                            <form>
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control form-control-lg rounded-3 border-2 ${
                                            errors.firstName ? "is-invalid" : ""
                                        }`}
                                        placeholder="Enter first name"
                                        name="firstName"
                                        value={firstName}
                                        onChange={(e) =>
                                            setFirstName(e.target.value)}
                                    />
                                    {errors.firstName && (
                                        <div className="invalid-feedback">
                                            {errors.firstName}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control form-control-lg rounded-3 border-2 ${
                                            errors.lastName ? "is-invalid" : ""
                                        }`}
                                        placeholder="Enter last name"
                                        value={lastName}
                                        onChange={(e) =>
                                            setLastName(e.target.value)}
                                    />
                                    {errors.lastName && (
                                        <div className="invalid-feedback">
                                            {errors.lastName}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        className={`form-control form-control-lg rounded-3 border-2 ${
                                            errors.email ? "is-invalid" : ""
                                        }`}
                                        placeholder="example@email.com"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)}
                                    />
                                    {errors.email && (
                                        <div className="invalid-feedback">
                                            {errors.email}
                                        </div>
                                    )}
                                </div>

                                <div className="d-grid gap-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg rounded-3 shadow-sm"
                                        onClick={SaveOrUpdateEmployee}
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponent;
