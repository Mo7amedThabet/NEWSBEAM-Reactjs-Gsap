import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import style from "./Navbar.module.css";

export default function Navbar() {
  const selectorRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    const activeItem = nav.querySelector(`.${style.active}`);

    const moveSelector = (element) => {
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const parentRect = nav.getBoundingClientRect();

      selectorRef.current.style.top = rect.top - parentRect.top + "px";
      selectorRef.current.style.left = rect.left - parentRect.left + "px";
      selectorRef.current.style.width = rect.width + "px";
      selectorRef.current.style.height = rect.height + "px";
    };

    moveSelector(activeItem);

    const items = nav.querySelectorAll("li");
    items.forEach((li) => {
      li.addEventListener("click", () => {
        items.forEach((el) => el.classList.remove(style.active));
        li.classList.add(style.active);
        moveSelector(li);
      });
    });

    window.addEventListener("resize", () => {
      const activeAgain = nav.querySelector(`.${style.active}`);
      moveSelector(activeAgain);
    });
  }, []);

  return (
    <div className={style.all}>
      <nav className={`${style.navbar} ${style.navbarMain}`}>
        <button className={style.navbarToggler}>
          <i className="fas fa-bars text-white"></i>
        </button>

        <div className={style.navbarSupportedContent} ref={navRef}>
          <ul>
            <div className={style.horiSelector} ref={selectorRef}>
              <div className={style.left}></div>
              <div className={style.right}></div>
            </div>

            <li className={`${style.navItem} ${style.active}`}>
              <Link className={style.navLink} to="">
                <i className="fas fa-tachometer-alt"></i> News Trend
              </Link>
            </li>

            <li className={style.navItem}>
              <Link className={style.navLink} to="tech">
                <i className="far fa-address-book"></i> Tech Crunch
              </Link>
            </li>

            <li className={style.navItem}>
              <Link className={style.navLink} to="">
                <i className="far fa-clone"></i> IN PROGRESS
              </Link>
            </li>

            <li className={style.navItem}>
              <Link className={style.navLink} to="">
                <i className="far fa-calendar-alt"></i> IN PROGRESS
              </Link>
            </li>

            <li className={style.navItem}>
              <Link className={style.navLink} to="">
                <i className="far fa-chart-bar"></i> IN PROGRESS
              </Link>
            </li>

            <li className={style.navItem}>
              <Link className={style.navLink} to="">
                <i className="far fa-copy"></i> IN PROGRESS
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
