/**
 * frontend/src/App.jsx
 */
 
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'
import './App.css'
import { Ping } from './components/Ping'
import { Page1 } from './pages/Page1'
import { Page2 } from './pages/Page2'
import { Records } from './pages/Records'
import { NotFound } from './pages/NotFound'
import { Provider } from './contexts'


function App() {
  return (
    <Router>
      <Provider>
        <Routes>
          <Route index element={<Page1 />} />
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="/ping" element={<Ping />} />
          <Route path="/records" element={<Records />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Provider>
    </Router>
  )
}

export default App