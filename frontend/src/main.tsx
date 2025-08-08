import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import AdminForm from "./pages/Admin/AdminForm"
import AdminPage from "./pages/Admin/AdminPage"
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path="/" element={<App/>}/>
    <Route path="/admin" element= {<AdminForm/>}/>
    <Route path="*" element={<App/>}/>
    <Route path="/admin/AdminInterface/" element={<AdminPage/>}/>
    </>

    
  )
)
createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
    
  
)
