import { useState } from "react";
import Donation from "./Donation";
import "./List.css";
import {
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
} from "@mui/material";

const List = ({ donationarr, isShekel }) => {
    const [sortType, setSortType] = useState(""); // Sorting type
    const [searchTerm, setSearchTerm] = useState(""); //Search word
    const campaignGoal = 100000000; //Campaign goal
    //Total donations
    const totalDonations = donationarr.reduce((sum, d) => sum + Number(d.amount), 0);
    //If the site status is in dollars — also calculate the amount in dollars
    const displayedTotal = isShekel
        ? totalDonations
        : (totalDonations / 3.8).toFixed(2);

    const displayedGoal = isShekel
        ? campaignGoal
        : (campaignGoal / 3.8).toFixed(2);

    // Progress percentage
    const percentOfGoal = Math.min((totalDonations / campaignGoal) * 100, 100).toFixed(2);

    const numberOfDonors = donationarr.length;

    if (!donationarr || donationarr.length === 0) {
        return <p>אין תורמים להצגה .</p>;
    }

    // --- מיון התרומות ---
    const sortedDonations = [...donationarr].sort((a, b) => {
        switch (sortType) {
            case "newest":
                return new Date(b.time) - new Date(a.time);
            case "oldest":
                return new Date(a.time) - new Date(b.time);
            case "highest":
                return b.amount - a.amount;
            case "lowest":
                return a.amount - b.amount;
            case "alphabetical":
                return a.name.localeCompare(b.name, "he");
            default:
                return 0;
        }
    });

    // --- סינון לפי חיפוש ---
    //create a new arry 
    const filteredDonations = sortedDonations.filter((d) =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="list-container">
            <h2>רשימת התרומות</h2>

            {/*Progress bar*/}
            <div className="progress-container">
                <p>התקדמות הקמפיין: {percentOfGoal}%</p>
                <p>מספר תורמים: {numberOfDonors}</p>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${percentOfGoal}%` }}
                    ></div>
                </div>
                <p>
                    סך כל התרומות: {displayedTotal.toLocaleString()}{" "}
                    {isShekel ? "₪" : "$"} / יעד: {displayedGoal.toLocaleString()}{" "}
                    {isShekel ? "₪" : "$"}
                </p>
            </div>

            {/* Search and sort*/}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    flexWrap: "wrap",
                    mt: 2,
                }}
            >
                <TextField
                    label="חיפוש לפי שם תורם"
                    variant="outlined"
                    size="small"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <FormControl size="small" sx={{ minWidth: 200 }}>
                    <InputLabel>מיון לפי</InputLabel>
                    <Select
                        value={sortType}
                        label="מיון לפי"
                        onChange={(e) => setSortType(e.target.value)}
                    >
                        <MenuItem value="newest">תרומה חדשה ביותר</MenuItem>
                        <MenuItem value="oldest">תרומה ישנה ביותר</MenuItem>
                        <MenuItem value="highest">התרומה הכי יקרה</MenuItem>
                        <MenuItem value="lowest">התרומה הכי זולה</MenuItem>
                        <MenuItem value="alphabetical">לפי סדר אלפביתי</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {/* Donations list*/}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "16px",
                    marginTop: "20px",
                }}
            >
                {filteredDonations.length > 0 ? (
                    filteredDonations.map((donor) => (
                        <Donation key={donor.id} item={donor} isShekel={isShekel} />
                    ))
                ) : (
                    <p>לא נמצאו תוצאות לחיפוש.</p>
                )}
            </div>
        </div>
    )};



    export default List;