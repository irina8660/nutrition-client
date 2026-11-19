import s from "./Header.module.scss";
import HeaderNavigation from "../HeaderItem/HeaderNavigation";
import HeaderControls from "../HeaderControls/HeaderControls";

export default function Header() {
  return (
    <header className={s.headerWrapper}>
      <HeaderNavigation />
      <HeaderControls />
    </header>
  );
}
