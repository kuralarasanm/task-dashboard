import '../styles/navbar.css';
import { useState } from 'react';
import { RiMenu2Fill } from "react-icons/ri";
import { FaSearch } from 'react-icons/fa';
import { MdOutlineNotificationsActive } from "react-icons/md";
import profile from '../images/profileimg.jpg';

const Navbar = () => {

    return (
        <nav className={`navbar`}>
            <div className="navbar-left">
                <RiMenu2Fill className='menu-icon'  />
            </div>

            <div className='navbar-search'>
                 <div style={{ position: 'relative', width: '200px' }}>
                  <input
                        type="text"
                        placeholder="Search"
                    />
                    <FaSearch
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '10px',
                            transform: 'translateY(-50%)',
                            color: '#888',
                        }}
                    />
                </div>
            </div>


            <div className={`navbar-end`}>
                <MdOutlineNotificationsActive className='notification' />
                <div className="drop-has-sub">
                    <img src={profile} alt="Profile" className="profile-image" />
                    <ul className='dropdown'>
                        <li className="profile-item"><a href="">Account</a></li>
                        <li className="profile-item"><a href="">Billing</a></li>
                        <li className="profile-item"><a href="">Settings</a></li>
                        <li className="profile-item"><a href="">Logout</a></li>
                    </ul>
                </div>
                <div className="profile-name">
                    <span>kuralarasan m</span>
                    <span className="profile-role">kuralarasan3112@gmail.com</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

