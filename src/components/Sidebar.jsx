import React from 'react'
import logo from '../images/logo.jpg';
import '../styles/sidebar.css';
import { RiHome3Line } from "react-icons/ri";
import { FaUserFriends } from "react-icons/fa";
import { HiOutlineInbox } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { FaRegFileAlt } from "react-icons/fa";
import { LuFileQuestion } from "react-icons/lu";
import { FaRegUserCircle } from "react-icons/fa";



const Sidebar = () => {
    return (
        <div className='sidebar'>
            <div className='sidebar-logo'>
                <img src={logo} alt="logo" />
            </div>
            <div className='sidebar-menu'>
                <li><RiHome3Line /></li>
                <li><FaUserFriends /></li>
                <li><HiOutlineInbox /></li>
                <li><FiPhoneCall /></li>
                <li><FaRegFileAlt /></li>

            </div>
            <div className='sidebar-footer'>
                <li><LuFileQuestion /></li>
                <li><FaRegUserCircle /></li>
            </div>
        </div>
    )
}

export default Sidebar
