import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
// import C_UpdateCalculator from './Class_components/C_UpdateCalculator.jsx'
// import Simplecalculator from './Function_component/Simplecalculator.jsx'
// import Memo from './Memo.jsx'
// import Call from './Call.jsx'
// import Reducer from './Reducer.jsx'
// import Custom from './Custom.jsx'
import Layout from './Laayout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Layout/>
  </StrictMode>
)
