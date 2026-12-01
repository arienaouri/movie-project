import { Routes, Route } from 'react-router-dom'; 
import { Home } from './pages/Home';
import { Film } from './pages/Film';
import { MyFavorite } from './pages/MyFavorite';
import { Layot } from './components/Layot';
export default function App(){
  return(
  <Routes>
    <Route element={<Layot/>}>
      <Route index element={<Home/>}/>
    <Route path='/film/:id' element={<Film/>}/>
    <Route path='/favorite' element={<MyFavorite/>}/>
    </Route>
  </Routes>
  )
}