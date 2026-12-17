import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import About from './pages/About'
import Assistant from './pages/Assistant'
import CropDetail from './pages/CropDetail'
import Crops from './pages/Crops'
import DiseaseDetail from './pages/DiseaseDetail'
import Diseases from './pages/Diseases'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Results from './pages/Results'
import SymptomChecker from './pages/SymptomChecker'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/crops" element={<Crops />} />
        <Route path="/crops/:id" element={<CropDetail />} />
        <Route path="/check" element={<SymptomChecker />} />
        <Route path="/results" element={<Results />} />
        <Route path="/diseases" element={<Diseases />} />
        <Route path="/diseases/:id" element={<DiseaseDetail />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
