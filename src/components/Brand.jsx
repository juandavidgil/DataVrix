
import logo  from "../assets/logo.png";
function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      aria-label="DataVrix Technologies, inicio"
    >
      <span className="brand-icon" aria-hidden="true">
       <img src={logo} alt="Logo de DataVrix Technologies" />
      </span>

      <span>
        DataVrix <strong>Technologies</strong>
      </span>
    </a>
  );
}

export default Brand;
