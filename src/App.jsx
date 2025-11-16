import React from 'react'
import {createBrowserRouter, Link, RouterProvider} from 'react-router-dom'
import Layout from './Component/Layout/Layout'
import Home from './Component/Home/Home'
import TechCrunch from './Component/TechCrunch/TechCrunch'


export default function App() {
  let routers=createBrowserRouter([
    {path:"",element:<Layout/> ,children:[
      {index:true,element:<Home/>},
      {path:"tech",element:<TechCrunch/>},
      
    ]}
  ])





  return <>

  <RouterProvider router={routers}/>
  
  
  </>
}
