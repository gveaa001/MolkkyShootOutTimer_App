import { Route, Routes } from 'react-router';
import Asetukset from './components/asetusnakyma';
import Pelaus from './components/pelausnakyma';
import { CssBaseline} from '@mui/material';

function App() {


  return (
    <>
    <CssBaseline/>
    <Routes>
      <Route path="/" element={<Asetukset />} />
      <Route path="/pelausnakyma" element={<Pelaus />} />
    </Routes>
    </>
  )
}

export default App
