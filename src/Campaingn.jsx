import { useState } from 'react';
import './App.css';

function Campaingn() {
  const [donationarr] = useState([
    { id: 1, name: "talya", for: "hityasvot", amount: 800, time: "07/08/2025" },
    { id: 2, name: "michael", for: "hityasvot", amount: 200, time: "09/08/2022" },
    { id: 3, name: "oded", for: "hityasvot", amount: 600, time: "07/08/2025" },
    { id: 4, name: "inbar", for: "hityasvot", amount: 70000, time: "05/02/2021" },
    { id: 5, name: "ofri", for: "hityasvot", amount: 50, time: "02/03/2022" },
    { id: 6, name: "ivru", for: "hityasvot", amount: 20, time: "07/08/2025" },
  ]);

  const campaignGoal = 100000000; //Campaign goal
  const totalDonations = donationarr.reduce((sum, d) => sum + Number(d.amount), 0); // Total donations
  const numberOfDonations = donationarr.length; //Number of donations
  const percentOfGoal = ((totalDonations / campaignGoal) * 100).toFixed(2); //Progress percentage

  return (
    <div className="campaign-page">
      <h1>סיכום קמפיין התרומות</h1>

      <div className="summary-box">
        <p><strong>סכום יעד הקמפיין:</strong> {campaignGoal.toLocaleString()} ₪</p>
        <p><strong>סך כל התרומות:</strong> {totalDonations.toLocaleString()} ₪</p>
        <p><strong>מספר התרומות:</strong> {numberOfDonations}</p>
        <p><strong>אחוז ההתקדמות:</strong> {percentOfGoal} %</p>
      </div>
    </div>
  );
}

export default Campaingn;
