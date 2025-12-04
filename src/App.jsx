import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// ייבוא רכיבים
import Form from "./Form.jsx";
import Donation from "./Donation.jsx";
import NavBar from "./NavBar.jsx";
import List from "./List.jsx";
import Slideshow from "./Slideshow.jsx";
import Card from "@mui/material/Card";

function App() {
  const [donationarr, setDonationarr] = useState(() => {
    const saved = localStorage.getItem("donations");
    return saved
      ? JSON.parse(saved)
      : [
        { id: 1, name: "talya", for: "hityasvot", amount: 80, time: "07/08/2025" },
        { id: 2, name: "michael", for: "hityasvot", amount: 200, time: "09/08/2022" },
        { id: 3, name: "oded", for: "hityasvot", amount: 600, time: "07/08/2025" },
      ];
  });
  const [isShekel, setIsShekel] = useState(true);

  const addDonation = (newDonation) => {
    setDonationarr([...donationarr, newDonation]);
  };
  // פונקציה להמרת סכום בודד (לטופס)
  // const convertCurrency = (amount) => {
  //   if (!amount) return "";
  //   const rate = 3.8;
  //   return isShekel
  //     ? (amount / rate).toFixed(2) // משקל לדולר
  //     : (amount * rate).toFixed(2); // מדולר לשקל
  // };

  // A function that converts between shekel and dollar
  const toggleCurrency = () => {
    const rate = 3.8; // שער ההמרה
    const updatedDonations = donationarr.map((donation) => {//Creates a new array of the same length
      const convertedAmount = isShekel
        ? (donation.amount / rate).toFixed(2) // משקל לדולר
        : (donation.amount * rate).toFixed(2); // מדולר לשקל

      return { ...donation, amount: convertedAmount };
    });
    setDonationarr(updatedDonations);
    setIsShekel(!isShekel);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Slideshow />
        <h1>גיוס תרומות להתיישבות יהודית</h1>


        <NavBar isShekel={isShekel} toggleCurrency={toggleCurrency} />
        <Routes>
          <Route path="/donations" element={<Form addDonation={addDonation} isShekel={isShekel} />} />
          <Route path="/list" element={<List donationarr={donationarr} isShekel={isShekel} />} />
          <Route path="*" element={<Form addDonation={addDonation} isShekel={isShekel} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
