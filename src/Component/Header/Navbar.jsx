import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getActive = (path) => {
    return location.pathname === path
      ? "text-xl text-[#1E293B] rounded-2xl item-center bg-white p-2"
      : "p-2 text-xl";
  };

  const links = (
    <>
      <li><NavLink to='/' className={getActive('/')}>Home</NavLink></li>
      <li><NavLink to='/allgroup' className={getActive('/allgroup')}>All-Groups</NavLink></li>
      <li><NavLink to='/creategroup' className={getActive('/creategroup')}>Create Groups</NavLink></li>
      <li><NavLink to='/mygroup' className={getActive('/mygroup')}>My-Groups</NavLink></li>
    </>
  );

  return (
    <div>
      <div className="navbar bg-[#1E293B] text-[#F1F5F9] shadow-xl px-10 py-10">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost p-0 lg:hidden"
            >
              {/* Image acting as dropdown toggle */}
              <img
                src="https://i.ibb.co/M51KZDqK/chess.png"
                alt="logo"
                className="size-16"
              />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow rounded-box w-52 gap-2 bg-[#1E293B]"
            >
              {links}
            </ul>
          </div>

          {/* Always visible brand name/logo for large screens */}
          <div className="hidden lg:flex items-center ml-2">
            <img src="https://i.ibb.co/M51KZDqK/chess.png" alt="logo" className="size-16" />
            <a className="btn btn-ghost text-2xl">Hobby-hub</a>
          </div>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-5 flex font-medium">
            {links}
          </ul>
        </div>

        <div className="navbar-end flex gap-6">
          {/* <div>
            <label className="flex cursor-pointer gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <path
      d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
  </svg>
  <input type="checkbox" value="synthwave" className="toggle theme-controller" />
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
</label>
          </div> */}
          <button onClick={()=>{ navigate('/login')}} className="btn btn-lg border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-8">
            Log-in
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
