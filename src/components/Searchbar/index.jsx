import SearchIcon from "../../assets/img/search-normal.svg";
import "./styles.scss";

const Searchbar = ({ placeholder, value = "", onChange }) => {
  return (
    <div className="Searchbar">
      <img src={SearchIcon} className="svg_icons" />
      <input
        placeholder={placeholder || "Search"}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Searchbar;
