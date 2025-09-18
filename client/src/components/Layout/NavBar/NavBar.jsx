import React from 'react'
import Topbar from './Topbar'
import NavMenu from './NavMenu'
import { NavLink } from 'react-router'
import Logo from '../../../assets/pngegg.png'

const NavBar = () => {
  return (
    <>
    <div className="navbar-container">
        <div className="row">
            <div className="col-md-2">
              <NavLink to='/'>
                  <img src={Logo} alt='logo' className='brandlogo' />
              </NavLink>
            </div>
            <div className="col-md-10">
                {/*topbar menu*/}
                <div> <Topbar /></div>
                {/*main menu */}
                <div> <NavMenu /></div>
            </div>
        </div>
    </div>
    </>
  )
}

export default NavBar
