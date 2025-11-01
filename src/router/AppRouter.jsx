import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from '../pages/Home/Home'
import About from '../pages/About/About'
import Layout from '../layout/Layout'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {path: "", element: <Home />},
      {path: "about", element: <About />}
    ]
  },
])

function AppRouter() {
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter