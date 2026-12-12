import Footer from '@/components/layouts.jsx/Footer';
import Header from '@/components/layouts.jsx/Header';
import React from 'react'
import { Link, NavLink, Outlet} from "react-router";

const PortfolioLayout = () => {
  return (
    <div>
      <Header />
      <main>
            <Outlet />
        </main>
      <Footer />
    </div>
  )
}

export default PortfolioLayout