import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import SearchOverlay from './components/SearchOverlay'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Category from './components/Category'
import About from './components/About'
import Menu, { items } from './components/Menu'
import MenuPopup from './components/MenuPopup'
import SpecialOffer from './components/SpecialOffer'
import Gallery from './components/Gallery'
import GalleryPopup from './components/GalleryPopup'
import History from './components/History'
import Chefs from './components/Chefs'
import Hours from './components/Hours'
import Testimonials from './components/Testimonials'
import Reservation from './components/Reservation'
import Blog from './components/Blog'
import Newsletter from './components/Newsletter'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { createContext, useReducer, useRef } from 'react'
import Order from './components/order'
const reducer=function(state,{type,payload}){
switch(type){
  case 'set':
    return{...state,activeBtn:payload}
    case 'add':
      return{...state}
      case 'insert':
        return{...state,productCart:[...state.productCart,payload]}
      case 'delete':
        return{...state,productCart:payload}
    default:
      return null
}
}
const initial={
  arr:items,
  activeBtn:0,
  productCart:[]
}
export const Context=createContext()
export default function App() {
  const[state,dispatch]=useReducer(reducer,initial)
  const catRef=useRef('All')
  return (
    
    <Context.Provider value={{state,dispatch,catRef}} >
      <TopBar />
      <Navbar />
      <SearchOverlay />
      <Hero />
      <Marquee />
      <Category />
      <About />
      <Menu />
      <MenuPopup />
      <Order />
      <SpecialOffer />
      <Gallery />
      <GalleryPopup />
      <History />
      <Chefs />
      <Hours />
      <Testimonials />
      <Reservation />
      <Blog />
      <Newsletter />
      <Contact />
      <Footer />
      <BackToTop />
      </Context.Provider>
  )
}
