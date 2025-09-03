import React from "react";
import { Link } from "react-router-dom";
import "./TopMenu.css"
import { PiListStarLight } from "react-icons/pi";
export default function TopMenu() {
  return (
    <div className="top-menu">
      <ul>
        <li>
          <Link to="/special-offers"
          >
            <PiListStarLight size={25} />
            پیشنهاد ویژه
          </Link>
        </li>

        <li className="has-submenu">
          <Link>برندها</Link>
          <ul className="submenu">
            <li><Link to="/brands/loreal">لورآل</Link></li>
            <li><Link to="/brands/garnier">گارنیر</Link></li>
            <li><Link to="/brands/nivea">نیوا</Link></li>
            <li><Link to="/brands/maxfactor">مکس فاکتور</Link></li>
            <li><Link to="/brands/cineere">سینره</Link></li>
          </ul>
        </li>

        <li className="has-submenu">
          <Link >آرایشی</Link>
          <ul className="submenu">
            <li><Link to="/makeup/lipstick">رژ لب</Link></li>
            <li><Link to="/makeup/foundation">کرم پودر</Link></li>
            <li><Link to="/makeup/eyeliner">خط چشم</Link></li>
          </ul>
        </li>

        <li className="has-submenu">
          <Link >مراقبت پوست</Link>
          <ul className="submenu">
            <li><Link to="/skincare/cream">کرم‌ها</Link></li>
            <li><Link to="/skincare/serum">سرم</Link></li>
            <li><Link to="/skincare/mask">ماسک</Link></li>
          </ul>
        </li>

        <li><Link to="/magazine">مجله خانومی</Link></li>
      </ul>
    </div>
  );
}
