import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import ListingDetail from "./pages/ListingDetail";
import AgentProfile from "./pages/AgentProfile";
import MortgageCalculator from "./pages/MortgageCalculator";
import Services from "./pages/Services";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/agents/:id" element={<AgentProfile />} />
          <Route path="/mortgage-calculator" element={<MortgageCalculator />} />
          <Route path="/services" element={<Services />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
