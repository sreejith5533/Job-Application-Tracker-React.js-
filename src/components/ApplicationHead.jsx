import "../assets/styles/application.css";
import { Link } from "react-router-dom";
function ApplicationHead({ setFilter , setSearch , search}) {
  return (
    <>
      <div className="row">
        <div className="col-12 col-md-4 heading-column">
          <div className="heading-div">
            <h3 className="application-heading">Applications</h3>

            <button id="menu-btn" className="menu-btn d-md-none">
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
        <div className="col-12 col-md-8 p-0 search-column">
          <div className="input-wrapper d-flex">
            <input
              value={search}
              onChange={(e)=> setSearch(e.target.value)}
              id="search-query"
              type="text"
              placeholder="Search by company or role"
              className="form-control"
            />
            <Link
              to="/addapplication"
              className="btn btn-primary add-application-btn"
            >
              Add
            </Link>
          </div>
        </div>
      </div>

      <div className="row align-items-center">
        <div className="col-md-8">
          <div className="tabs-group d-none d-md-flex align-items-center">
            <button
              className="tab active text-white"
              id="all-jobs"
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className="tab text-white"
              id="applied-btn"
              onClick={() => setFilter("applied")}
            >
              Applied
            </button>
            <button
              className="tab text-white"
              id="interview-btn"
              onClick={() => setFilter("interviewing")}
            >
              Interview
            </button>
            <button
              className="tab text-white"
              id="offer-btn"
              onClick={() => setFilter("offer")}
            >
              Offer
            </button>
          </div>
        </div>
        <div className="col-md-4 source-column">
          <div className="input-group mb-3 dropdown-source source-group d-flex d-md-none">
            <label
              className="input-group-text source-label"
              htmlFor="inputGroupSelect01"
            >
              Source
            </label>
            <select
              className="form-select source-select"
              id="inputGroupSelect01"
            >
              <option
                defaultValue={""}
                className="text-center"
                onClick={() => setFilter("all")}
              >
                All
              </option>
              <option
                value="1"
                className="text-center"
                onClick={() => setFilter("applied")}
              >
                Applied
              </option>
              <option
                value="2"
                className="text-center"
                onClick={() => setFilter("interview")}
              >
                Interview
              </option>
              <option
                value="3"
                className="text-center"
                onClick={() => setFilter("offer")}
              >
                Offer
              </option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}

export default ApplicationHead;
