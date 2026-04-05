import applicationImg from "../assets/images/application.jpg";




function AddapplicationImg({heading}) {
  return (
    <div className="col-12 col-md-6">
      <div className="heading-wrapper">
        <div className="heading-div">
          <h3 className="application-heading">{heading}</h3>
          <button id="menu-btn" className="menu-btn d-md-none">
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
        <div className="img-div">
          <img src={applicationImg} alt="application-img" />
        </div>
      </div>
    </div>
  );
}




export default AddapplicationImg