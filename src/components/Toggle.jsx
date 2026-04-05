import "../assets/styles/toggle.css";

function Toggle() {
  return (
    <label className="switch">
      <input type="checkbox" className="checkbox" id="message-toggler" />
      <div className="slider"></div>
    </label>
  );
}

export default Toggle;
