import {useEffect, useState} from 'react'
import { Routes, Route } from "react-router";
import './App.css'
import Header from "./components/layout/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import DefisPage from "./pages/DefisPage.jsx";
import BadgesPage from "./pages/BadgesPage.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import Footer from "./components/layout/Footer.jsx";

function App() {
    const [profilActif, setProfilActif] = useState("lea");
    const [profils, setProfils] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/users")
            .then(response => response.json())
            .then(data => setProfils(data))
    }, [])
  return (
    <>
      <Header profilActif={profilActif} setProfilActif={setProfilActif} profils={profils} />
      <Routes>
        <Route path="/" element={<HomePage profilActif={profilActif} profils={profils} />} />
        <Route path="/defis" element={<DefisPage profilActif={profilActif} profils={profils} />} />
        <Route path="/badges" element={<BadgesPage profilActif={profilActif} profils={profils} />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
