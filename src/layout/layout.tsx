import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <Link to={"/"}>
        <p>Async</p>
        </Link>
        <Link to={"todosync"}>
        <p>Sync</p>
        </Link>
      <Outlet />
    </div>
  )
}

export default Layout