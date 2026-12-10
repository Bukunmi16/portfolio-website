import React from 'react'
import { Link, NavLink, Outlet} from "react-router";

const PortfolioLayout = () => {
  return (
    <div>
        Portfolio Layout
        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default PortfolioLayout