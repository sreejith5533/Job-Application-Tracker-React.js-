import { useRef } from "react";



function InfoCard({ editedUser, setEditedUser}) {
  
  const handleChange = (e) => {
    const { id, value } = e.target;
    setEditedUser((prev) => ({
      ...prev,
      [id]: value,
    }));
  };


  const fileInputRef = useRef(null);


  const handleButtonClick = ()=>{
    fileInputRef.current.click();
  }


  const handleFileImage = (e)=>{
    const file = e.target.files[0];
    if (file){
      const imageUrl = URL.createObjectURL(file)

      setEditedUser((prev)=>({
        ...prev,
        image : imageUrl
      }))
    }
  }


  return (
    <div className="card settings-card text-light mb-4 shadow-lg">
      <div className="card-body card-body-div">
        <div className="d-flex align-items-center heading-text mb-2">
          <i className="fa-solid fa-user"></i>
          <h5 className="sub-heading">Profile Information</h5>
        </div>
        <hr className="hr-line" />
        <div className="row align-items-center">
          <div className="col-md-3 settings-profile-div">
            <div className="profile-img-div">
              <img
                id="user-profile"
                src={editedUser?.image || "https://bootdey.com/img/Content/avatar/avatar7.png"}
                alt="profile-img"
                className="rounded-circle mb-2 settings-profile"
              />
              <div className="change-btn">
                <button className="btn-sm" id="image-btn" onClick={handleButtonClick}>
                  <i className="fa-solid fa-pen"></i>
                </button>
                <input type="file" name="file" id="fileInput" hidden ref={fileInputRef} onChange={handleFileImage} />
              </div>
            </div>
            <div className="text-center person-info mt-3">
              <p className="person-name" id="user-name">
                {editedUser?.name}
              </p>
              <p id="person-work" className="person-work">
                {editedUser?.title}
              </p>
            </div>
          </div>
          <div className="col-md-9">
            <div className="row">
              <div className="col-md-6">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Full Name
                  </label>
                  <input
                    value={editedUser?.name || ""}
                    onChange={handleChange}
                    id="name"
                    type="text"
                    className="form-control"
                    placeholder="name"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Email Address
                  </label>
                  <input
                    value={editedUser?.email || ""}
                    onChange={handleChange}
                    id="email"
                    type="email"
                    className="form-control"
                    placeholder="Email"
                  />
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Professional Title
                  </label>
                  <input
                    id="title"
                    value={editedUser.title || ""}
                    onChange={handleChange}
                    type="text"
                    className="form-control"
                    placeholder="e.g Senior Software Engineer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfoCard;
