import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import FirstComponent from './components/exercises/FirstComponent'
import Card from './components/Card'
import MainGoal from './components/exercises/MainGoal'
import CourseGoal from './components/exercises/CourseGoal'
import Login from './components/exercises/Login'
import Discount from './components/exercises/Discount'
import Delete from './components/exercises/Delete'
import CardBox from './components/cards/CardBox'
import ShoppingItem from './components/exercises/ShoppingItem'
import Homepage from './pages/Homepage'
import ContentPage from './pages/ContentPage'
import ErrorPage from './pages/ErrorPage'
import CoursesList from './pages/CoursesList'
import CourseDetail from './pages/CourseDetail'
import {userData, objectivos, cGoals} from './data/ourData'
import FrontOffice from './layouts/FrontOffice'
import LayoutNatal from './layouts/LayoutNatal'
import Prendas from './pages/prendas/Prendas'
import PrendaDetalhe from './pages/prendas/PrendaDetalhe'
import { Jack } from './pages/prendas/Prendas'
import { Grinch } from './pages/prendas/Prendas'
import { Gizmo } from './pages/prendas/Prendas'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
 
const routes = createBrowserRouter([
  {path: "/", 
    errorElement: <ErrorPage/>,
    element: <FrontOffice/>,
    children: [
      {path: "", element: <Homepage/>},
      {path: "content", element: <ContentPage/>},
      {path: "courses", element: <CoursesList/>},
      {path: "coursegoal", element: <CourseGoal/>},
      {path: "courses/course-detail/:name/", element: <CourseDetail/>},
      {path: "delete", element: <Delete/>},
      {path: "discount", element: <Discount/>},
      {path: "login", element: <Login name='Licínia'/>},
      {path: "maingoal", element: <MainGoal/>},
      {path: "shoppingitem", element: <ShoppingItem/>},
      {path: "cardbox", element: <CardBox/>}
    ]},
    {
  path: "/prendas",
  errorElement: <ErrorPage/>,
  element: <LayoutNatal/>,
  children: [
    {
      path: "",
      element: <Prendas/>,
      children: [
        { path: "jack", element: <Jack/> },
        { path: "grinch", element: <Grinch/> },
        { path: "gizmo", element: <Gizmo/> },
        { path: "detalhe/:id", element: <PrendaDetalhe /> }
      ]
    }
  ]
}
]);


function App() {
  const [count, setCount] = useState(0)
return <RouterProvider router={routes}/>


//   return (
//     <>
//     <ShoppingItem/>
//     <CardBox/>
//     <Delete/>
//     <Login name='Licínia'/>
//     {/* <CourseGoal title={cGoals.title} description={cGoals.description}/> */}
//     <CourseGoal {...cGoals}/>


// <Discount/>
//      <FirstComponent/>
//      <MainGoal texto={objectivos[0]}/>
//      <MainGoal texto={objectivos[1]}/>
//      <MainGoal texto={objectivos[2]}/>
     
//       <section id="center">
        
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Vamos começar React em SD</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((prev) => prev + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
// <Card {...userData}/>
//         <Card firstName="Bruno" title="Coordenador"/>
//           <Card firstName="António" title="Formador"/>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }
}
export default App
