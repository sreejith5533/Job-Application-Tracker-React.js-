import { useState } from "react";
import { useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";
import Applications from "../pages/Applications";
import { useNavigate } from "react-router-dom";
function EditApplcationForm({ app }) {
  const { applications, setApplications } = useContext(ApplicationContext);

  const [formData, setFormData] = useState(app);

  console.log(app);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  console.log(formData);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedApps = applications.map((item)=>{
      if(String(item.id) === String(formData.id)){  
        const existingTimeline = item.timeline || [];

        const newEntry = {
          status : formData.status,
          date : formData.appliedDate,
        }

        const isSame = existingTimeline.length > 0 && existingTimeline[existingTimeline.length -1].status === newEntry.status;

        const updatedTimeline = isSame ? existingTimeline : [...existingTimeline, newEntry];


        return {
          ...item,
          ...formData,
          timeline : updatedTimeline,
        }
      }
      return item;
    });

    setApplications(updatedApps);
  };

  const converBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/jobDetails/${app.id}`);
  };

  return (
    <div className="col-12 col-md-6">
      <div className="edit-form-div">
        <form
          action="#"
          onSubmit={handleSubmit}
          className="form-data"
          id="edit-form"
        >
          <div className="row">
            <h2 className="text-white form-heading">Application Details</h2>
          </div>

          <div className="row gy-4 w-100">
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="companyName">
                Company Name
              </label>
              <input
                value={formData.companyName}
                onChange={handleChange}
                type="text"
                id="companyName"
                className="form-control"
                placeholder="Enter Company Name"
              />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="role">
                Role
              </label>
              <br />
              <input
                value={formData.role}
                onChange={handleChange}
                type="text"
                id="role"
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
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="appliedDate">
                Applied Date
              </label>
              <input
                value={formData.appliedDate}
                onChange={handleChange}
                type="date"
                id="appliedDate"
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group w-100 mt-3 link-group">
            <label className="form-label" htmlFor="apply-link">
              Application Link
            </label>
            <br />
            <input
              value={formData.applyLink}
              onChange={handleChange}
              type="text"
              id="applyLink"
              className="form-control"
              placeholder="Enter application link"
            />
          </div>
          <div className="form-group w-100 mt-3 text-group">
            <label htmlFor="note-text" className="form-label">
              Notes
            </label>
            <br />
            <textarea
              value={formData.noteText}
              onChange={handleChange}
              name="notes"
              id="noteText"
              placeholder="Enter notes"
              className="w-100"
            ></textarea>
          </div>
          <div className="row mt-3">
            <h2 className="text-white form-heading">Contact Information</h2>
          </div>
          <div className="row w-100">
            <div className="col-md-6">
              <label htmlFor="hiringmanager" className="form-label">
                Hiring Manager
              </label>
              <input
                value={formData.hiringManager || ""}
                onChange={handleChange}
                type="text"
                id="hiringManager"
                className="form-control"
                placeholder="Enter hiring manager name"
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                value={formData.email || ""}
                onChange={handleChange}
                type="email"
                id="email"
                className="form-control"
                placeholder="Enter email"
              />
            </div>
          </div>
          <div className="row mt-3">
            <h2 className="text-white form-heading">Attachments</h2>
          </div>
          <div className="row w-100">
            <div className="col-12 col-md-6">
              <label htmlFor="resume" className="form-label">
                Resume
              </label>
              <input
                onChange={async (e) => {
                  const file = e.target.files[0];
                  const base64 = await converBase64(file);

                  setFormData((prev) => ({
                    ...prev,
                    resume: base64,
                  }));
                }}
                type="file"
                id="resume"
                className="form-control"
              />
            </div>
            <div className="col-12 col-md-6">
              <label htmlFor="coverletter" className="form-label">
                Cover Letter
              </label>
              <input
                onChange={async (e) => {
                  const file = e.target.files[0];
                  const base64 = await converBase64(file);

                  setFormData((prev) => ({
                    ...prev,
                    coverletter: base64,
                  }));
                }}
                type="file"
                id="coverletter"
                className="form-control"
              />
            </div>
          </div>

          <div className="add-cancel-div mt-3">
            <button
              onClick={handleNavigate}
              className="btn btn-primary"
              id="add-application"
              type="submit"
            >
              Update Application
            </button>
            <button id="cancel-btn" className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditApplcationForm;
