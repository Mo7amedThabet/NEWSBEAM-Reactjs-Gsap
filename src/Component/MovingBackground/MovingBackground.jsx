import React from "react";
import style from "./MovingBackground.module.css";

export default function MovingBackground() {
  return (
    <div className={style.area}>
      <ul className={style.circles}>
        <li /><li /><li /><li /><li />
        <li /><li /><li /><li /><li />
      </ul>
    </div>
  );
}
