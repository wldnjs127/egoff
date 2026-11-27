import { useState } from "react";
import { Link, NavLink } from "react-router";
import ExternalLinkIcon from "./ExternalLinkIcon.jsx";
import { getInstagramProfileUrl, officialInstagramUrl, officialXUrl } from "../data/socialLinks.js";
import { getContentExternalUrl, getSmartStoreUrl, shopStoreHomeUrl } from "../data/shop.js";
import "./BottomNaV.css";

const menus = [
  { to: "/egoff", label: "egoff" },
  { to: "/archive", label: "아카이브" },

  { to: "/contents", label: "컨텐츠" },
  { to: "/board", label: "게시판" },
  { to: "/calendar", label: "달력", hidden: true },
  { to: "/support", label: "후원하기" },
];

const externalLinks = [
  { type: "instagram", label: "egoff 공식 인스타그램", href: getInstagramProfileUrl(officialInstagramUrl) },
  { type: "x", label: "egoff 공식 X", href: getContentExternalUrl(officialXUrl) },
  { type: "store", label: "egoff 스마트스토어", href: getSmartStoreUrl(shopStoreHomeUrl) },
].filter(({ href }) => href);

export default function BottomNav() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <footer className="site-footer">
      <div className="bottom-bar">
        <button
          type="button"
          className="bottom-menu-button"
          aria-expanded={isOpen}
          aria-controls="bottom-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "닫기" : "메뉴"}
        </button>

        <nav
          id="bottom-navigation"
          className={`bottom-navigation ${isOpen ? "is-open" : ""}`}
          data-mobile-menu
          data-open={isOpen}
          aria-label="주 메뉴"
        >
          {menus.filter((menu) => !menu.hidden).map((menu) => (
            <NavLink key={menu.to} to={menu.to} onClick={closeMenu}>
              {menu.label}
            </NavLink>
          ))}
        </nav>

        {externalLinks.length > 0 && (
          <nav className="bottom-external-links" aria-label="외부 링크">
            {externalLinks.map(({ type, label, href }) => (
              <a key={type} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={label} title={label} onClick={closeMenu}>
                <ExternalLinkIcon type={type} size={type === "instagram" ? 24 : undefined} />
              </a>
            ))}
          </nav>
        )}

        <Link className="bottom-home" to="/" onClick={closeMenu}>
          egoff
        </Link>
      </div>
      <small className="bottom-copyright">© {new Date().getFullYear()} egoff. All rights reserved.</small>
    </footer>
  );
}
