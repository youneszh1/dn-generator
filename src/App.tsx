import { BrowserRouter, Route, Routes } from "react-router-dom"

import Layout from "./layout/Layout"
import Generators from "./pages/Generators"
import Home from "./pages/Home"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="generators" element={<Generators />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App




