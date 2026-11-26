import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import Inlineexample from './Inlineexample.jsx'
import Product from './Product.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Product/>
  </StrictMode>
)
