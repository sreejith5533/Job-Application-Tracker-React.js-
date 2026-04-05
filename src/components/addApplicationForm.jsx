import "../assets/styles/addapplication.css";
import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";

import { ApplicationContext } from "../context/ApplicationContext";

function AddApplicationForm() {
  const { setApplications } = useContext(ApplicationContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    status: "applied",
    appliedDate: "",
    deadline: "",
    applyLink: "",
    noteText: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.companyName ||
      !formData.role ||
      !formData.status ||
      !formData.appliedDate ||
      !formData.deadline ||
      !formData.applyLink ||
      !formData.noteText
    ) {
      alert("Please fill all the fields");
      return;
    }

    const newApplication = {
      id: Date.now(),
      ...formData,
      timeline: [
        {
          status: formData.status,
          date: new Date().toISOString().split("T")[0],
        },
      ],
      hiringManager: "",
      email: "",
      resume: "",
      coverletter: "",
    };

    setApplications((prev) => [...prev, newApplication]);

    setFormData({
      companyName: "",
      role: "",
      status: "applied",
      appliedDate: "",
      deadline: "",
      applyLink: "",
      noteText: "",
    });

    alert("Application added successfully");

    navigate("/applications");
  };

  return (
    <>
      <div className="col-12 col-md-6">
        <div className="application-form-div">
          <form action="#" className="form-data" onSubmit={handleSubmit}>
            <div className="row w-100">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="companyName">
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  value={formData.companyName}
                  className="form-control"
                  onChange={handleChange}
                  placeholder="Enter Company Name"
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="role">
                  Role
                </label>
                <br />
                <input
                  type="text"
                  id="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Role"
                />
              </div>
            </div>

            <div className="row w-100 mt-4">
              <div className="col-12 col-md-6">
                <label htmlFor="status" className="form-label">
                  {" "}
                  Status{" "}
                </label>

                <div className="input-group">
                  <select
                    className="form-select"
                    id="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="applied">Applied</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="appliedDate">
                  Applied Date
                </label>
                <input
                  type="date"
                  id="appliedDate"
                  value={formData.appliedDate}
                  className="form-control"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row w-100 mt-4">
              <div className="col-12 col-md-6">
                <div className="form-group">
                  <label className="form-label" htmlFor="apply-link">
                    Application Link
                  </label>
                  <br />
                  <input
                    type="text"
                    id="applyLink"
                    value={formData.applyLink}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter application link"
                  />
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="form-group">
                  <label className="form-label" htmlFor="deadline">
                    Deadline
                  </label>
                  <br />
                  <input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter application link"
                  />
                </div>
              </div>
            </div>
            <div className="form-group w-100 mt-3 textarea">
              <label htmlFor="note-text" className="form-label">
                Notes
              </label>
              <br />
              <textarea
                name="notes"
                value={formData.noteText}
                onChange={handleChange}
                id="noteText"
                placeholder="Enter notes"
                className="w-100 form-control"
              ></textarea>
            </div>

            <div className="buttons-div mt-3">
              <button
                type="submit"
                className="btn btn-primary"
                id="add-application"
              >
                Add Application
              </button>
              <button className="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddApplicationForm;
