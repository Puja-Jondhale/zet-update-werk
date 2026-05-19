import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import StatsSection from "./components/StatSection";
import Verticals from "./components/Verticals";
import Clients from "./components/Clients";
import Advantage from "./components/Advantage";
import GlobalFootprint from "./components/GlobalFootprint";
import SuppliersSection from "./components/SuppliersSection";
import ZetwerkOS from "./components/ZetwerkOS";
import Board from "./components/Board";
import Leadership from "./components/Leadership";
import InvestorsSection from "./components/InvestorsSection";
import Footer from "./components/Footer";
import Electronics from "./components/Electronics";
import AerospaceandDefence from "./components/AerospaceandDefence";
import Energytransition from "./components/Energytransition";
import CapitalGoods from "./components/CapitalGoods";
import Productandtechnology from "./components/Productandtechnology";
import Commodities from "./components/Commodities";
import PrecisionManufacturing from "./components/PrecisionManufacturing";
import LifeatZetwerk from "./components/LifeatZetwerk";
import Careers from "./components/Careers";
import PressRelease from "./components/PressRelease";
import MediaCenter from "./components/MediaCenter";
import Policies from "./components/Policies";
import "./App.css";

/* HOME PAGE */
const HomePage = () => {
  return (
    <>
      <Home />
      <About />
      <StatsSection />
      <Verticals />
      <Clients />
      <Advantage />
      <GlobalFootprint />
      <SuppliersSection />
      <ZetwerkOS />
      <Board />
      <Leadership />
      <InvestorsSection />
    </>
  );
};

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/aerospaceandDefence" element={<AerospaceandDefence/>}/>
        <Route path="/Energytransition" element={<Energytransition/>}/>
        <Route path="/capitalgoods" element={<CapitalGoods/>}/>
        <Route path="/productandtechnology" element={<Productandtechnology/>}/>
        <Route path="/commodities" element={<Commodities/>}/>
        <Route path="/precisionmanufacturing" element={<PrecisionManufacturing/>}/>

        <Route path="/leadership" element={<Leadership />} />
        <Route path="/board" element={<Board />} />
        <Route path="/lifeatZetwerk" element={<LifeatZetwerk/>}/> 
        <Route path="/careers" element={<Careers/>}/>

        <Route path="/PressRelease" element={<PressRelease/>}/>
        <Route path="/MediaCenter" element={<MediaCenter/>}/>

        <Route path="/Policies" element={<Policies />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;