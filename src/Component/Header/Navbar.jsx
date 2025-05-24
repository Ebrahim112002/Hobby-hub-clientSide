import React, { useContext, useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Authcontext } from '../../Provider/Authprovider';
import Swal from 'sweetalert2';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getActive = (path) => {
    return location.pathname === path
      ? "text-xl text-[#1E293B] rounded-2xl item-center bg-white p-2"
      : "p-2 text-xl";
  };

  const { user, logout } = useContext(Authcontext);

  const handleLogout = () => {
    logout()
      .then(() => {
        Swal.fire({
          icon: 'success',
          title: 'Logged Out',
          text: 'You have been signed out successfully!',
          confirmButtonColor: '#6366F1'
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: error.message || 'Something went wrong!',
          confirmButtonColor: '#EF4444'
        });
      });
  };

  // DaisyUI theme state (light by default)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  // Update the `data-theme` attribute on <html>
  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const links = (
    <>
      <li><NavLink to='/' className={getActive('/')}>Home</NavLink></li>
      <li><NavLink to='/allgroup' className={getActive('/allgroup')}>All-Groups</NavLink></li>
      {user && (
        <>
          <li>
            <NavLink to="/creategroup" className={getActive("/creategroup")}>
              Create Groups
            </NavLink>
          </li>
          <li>
            <NavLink to="/mygroup" className={getActive("/mygroup")}>
              My-Groups
            </NavLink>
          </li>
        </>
      )}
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

        <div className="navbar-end flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">
                {user.displayName}
              </span>

              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-600">
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-md border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-6"
              >
                Log-out
              </button>
            </div>
          ) : (
            <button
              onClick={() => { navigate('/login') }}
              className="btn btn-lg border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-6"
            >
              Log-in
            </button>
          )}

          {/* DaisyUI Theme toggle button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="btn btn-circle btn-sm border-none bg-[#9DA0DF] hover:bg-[#EDEBFD]"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              // Moon icon for dark mode
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
              </svg>
            ) : (
              // Sun icon for light mode
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.485-8.485h1M3.515 12.515h1m13.364 4.95l.707.707M6.343 6.343l.707.707m12.02 5.656l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
