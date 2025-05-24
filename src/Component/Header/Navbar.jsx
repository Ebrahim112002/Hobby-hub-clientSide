import React, { useContext } from 'react';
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

        <div className="navbar-end flex gap-6">
          {user ? (
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-600">
                <img src={user.photoURL} alt="User" className="w-full h-full object-cover" />
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-lg border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-8"
              >
                Log-out
              </button>
            </div>
          ) : (
            <button
              onClick={() => { navigate('/login') }}
              className="btn btn-lg border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-8"
            >
              Log-in
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
