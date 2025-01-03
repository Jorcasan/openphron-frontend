import { Link } from "react-router-dom";
import logoSrc from "../../assets/logo.png";

export function Logo() {
  return (
    <Link to="/">
      <div className="w-[100px] md:w-[140px]">
        <img
          src={logoSrc}
          alt="logo"
          width={140}
          height={40}
          className="object-contain"
        />
      </div>
    </Link>
  );
}
