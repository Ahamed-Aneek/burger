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
import { createContext, useEffect, useReducer, useRef } from 'react'
import Order from './components/order'
import Login from './components/Login'
import Admin from './components/Admin'

function getStoredUser() {
  try {
    const raw = localStorage.getItem('sarab_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function getStoredItems() {
  try {
    const raw = localStorage.getItem('sarab_menu_items')
    if (!raw) return items
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : items
  } catch {
    return items
  }
}

function getPageFromHash() {
  if (window.location.hash === '#login') return 'login'
  if (window.location.hash === '#admin') return 'admin'
  return 'home'
}

function persistItems(nextItems) {
  localStorage.setItem('sarab_menu_items', JSON.stringify(nextItems))
  return nextItems
}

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
      case 'set_page':
        return{...state,page:payload}
      case 'set_user':
        return{...state,user:payload}
      case 'add_item':
        return{...state,arr:persistItems([payload,...state.arr])}
      case 'update_item':
        return{
          ...state,
          arr:persistItems(state.arr.map((it,idx)=>idx===payload.index?payload.item:it)),
        }
      case 'delete_item':
        return{
          ...state,
          arr:persistItems(state.arr.filter((_,idx)=>idx!==payload)),
        }
      case 'reset_items':
        localStorage.removeItem('sarab_menu_items')
        return{...state,arr:items}
    default:
      return null
}
}
const initial={
  arr:getStoredItems(),
  activeBtn:0,
  productCart:[],
  page:getPageFromHash(),
  user:getStoredUser(),
}
export const Context=createContext()
export default function App() {
  const[state,dispatch]=useReducer(reducer,initial)
  const catRef=useRef('All')

  useEffect(() => {
    const onHashChange = () => {
      dispatch({
        type: 'set_page',
        payload: getPageFromHash(),
      })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    
    <Context.Provider value={{state,dispatch,catRef}} >
      {state.page === 'login' ? (
        <Login />
      ) : state.page === 'admin' ? (
        <Admin />
      ) : (
        <>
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
        </>
      )}
      </Context.Provider>
  )
}
