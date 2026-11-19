import Link from "next/link";
import s from "./HeaderNavigation.module.scss";

const HEADER_MENU_ITEMS = [
  {
    label: "home",
    href: "/",
  },
  {
    label: "products",
    href: "/products",
  },
  {
    label: "booking",
    href: "/booking",
  },
  {
    label: "client area",
    href: "/client-area",
  },
];

export default function HeaderNavigation() {
  return (
    <nav className={s.nawWrapper}>
      {HEADER_MENU_ITEMS.map((item) => (
        <Link key={item.label} href={item.href} className={s.HeaderMenuItem}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
