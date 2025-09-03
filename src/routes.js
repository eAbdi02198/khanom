import Home from "./pages/Home";
import About from "./pages/About";
import Panel from "./pages/Panel";
import Products from "./pages/Products";
import Product from "./pages/Product";
import Blog from "./pages/Blog";
import SpecialOffers from "./pages/SpecialOffers";
import Loreal from "./pages/Loreal";
import Garnier from "./pages/Garnier"
import Nivea from "./pages/Nivea"
import MaxFactor from "./pages/MaxFactor"
import Cineere from "./pages/Cineere"
import Lipstick from "./pages/Lipstick.js"
import Foundation from "./pages/Foundation.js"
import Eyeliner from "./pages/Eyeliner.js"
import Cream from "./pages/Cream.js"
import Serum from "./pages/Serum.js";
import Mask from "./pages/Mask.js"
import Cart from "./pages/Cart.js"
import Login from "./pages/Login.js"
import Game1 from "./pages/Game1.js";
import Anxiety from "./pages/Anxiety.js"
import Kalista from "./pages/Kalista.js"
import Ginagen from "./pages/Ginagen.js"
import Ardene from "./pages/Ardene.js"
import Jute from "./pages/Jute.js"
import Dermalog from "./pages/Dermalog.js"
import Areuok from "./pages/Areuok.js"
import Ovoka from "./pages/Ovoka.js"
import ZivarAlat from "./pages/ZivarAlat.js"
import ColdPerfume from "./pages/ColdPerfume"
import Sunscreen from "./pages/Sunscreen.js"
import Hairmask from "./pages/Hairmask.js"
import Hidroderm from "./pages/Hidroderm.js"
import Mokammel from "./pages/Mokammel.js"
import MackeUp from "./pages/MackeUp.js"
import Electronic from "./pages/Electronic.js"
let routes = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/panel", element: <Panel /> },
  { path: "/products/search/:name", element: <Products /> },
  { path: "/product/:id", element: <Product /> }, // جزئیات محصول با پارامتر id
  { path: "/blog", element: <Blog /> },
  {path:"/special-offers",element:<SpecialOffers></SpecialOffers>},
  {path:"/brands/loreal",element:<Loreal></Loreal>},
  {path:"/brands/garnier",element:<Garnier></Garnier>},
  {path:"/brands/nivea",element:<Nivea></Nivea>},
  {path:"/brands/maxfactor",element:<MaxFactor></MaxFactor>},
  {path:"/brands/cineere",element:<Cineere></Cineere>},
  {path:"/makeup/lipstick",element:<Lipstick></Lipstick>},
  {path:"/makeup/foundation",element:<Foundation></Foundation>},
  {path:"/makeup/eyeliner",element:<Eyeliner></Eyeliner>},
  {path:"/skincare/cream",element:<Cream></Cream>},
  {path:"/skincare/serum",element:<Serum></Serum>},
  {path:"/skincare/mask",element:<Mask></Mask>},
  {path:"/cart",element:<Cart></Cart>},
  {path:"/login",element:<Login></Login>},
  {path:"/landing/game1",element:<Game1></Game1>},
  {path:"landing/anxiety",element:<Anxiety></Anxiety>},
  {path:"/brands/kalista",element:<Kalista></Kalista>},
  {path:"/brands/ginagen",element:<Ginagen></Ginagen>},
  {path:"brands/ardene",element:<Ardene></Ardene>},
  {path:"/brands/jute",element:<Jute></Jute>},
  {path:"brands/dermalog",element:<Dermalog></Dermalog>},
  {path:"/brands/areuok",element:<Areuok></Areuok>},
  {path:"brands/ovoka",element:<Ovoka></Ovoka>},
  {path:"/zivaralat",element:<ZivarAlat></ZivarAlat>},
  {path:"/coldperfume",element:<ColdPerfume></ColdPerfume>},
  {path:"/sunscreen",element:<Sunscreen></Sunscreen>},
  {path:"/hairmask",element:<Hairmask></Hairmask>},
  {path:"/hidroderm",element:<Hidroderm></Hidroderm>},
  {path:"/mokammel",element:<Mokammel></Mokammel>},
  {path:"/categories/makeup",element:<MackeUp></MackeUp>},
  {path:"/categories/electronic-devices",element:<Electronic></Electronic>}
  
];

export default routes;
