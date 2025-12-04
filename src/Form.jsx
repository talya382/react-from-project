import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

export default function Form({ addDonation, isShekel }) {
  //The current donation details that the user enters
  const [donation, setDonation] = useState({
    id: Date.now(),
    name: "",
    for: "",
    amount: "",
    time: new Date().toLocaleDateString(),
  });

  // change field values 
  const handleChange = (e) => {
    setDonation({ ...donation, [e.target.name]: e.target.value });
  };
  //Submit the form
  //send the from
  const handleSubmit = (e) => {
    e.preventDefault();
    //Adding the new donation
    addDonation(donation);
    //restart the field
    setDonation({
      id: Date.now(),
      name: "",
      for: "",
      amount: "",
      time: new Date().toLocaleDateString(),
    });
    alert("התרומה נוספה בהצלחה!");
  };

  // const handleConvert = () => {
  //   const newAmount = convertCurrency(donation.amount);
  //   setDonation({ ...donation, amount: newAmount });
  // };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "70vh",
        backgroundColor: "#f5f5f5",
        direction: "rtl",
      }}
    >
      <Card sx={{ width: 400, boxShadow: 4, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            הוספת תרומה חדשה
          </Typography>


          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField //Field for entering the donor's name
              label="שם תורם"
              name="name"
              fullWidth
              value={donation.name}
              onChange={handleChange}
              margin="normal"
              required
            />



            <TextField //Field for entering the donation goal
              label="למען"
              name="for"
              fullWidth
              value={donation.for}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField //Field for entering the donation amount with currency displayed
              label={`סכום (${isShekel ? "₪" : "$"})`}
              name="amount"
              type="number"
              fullWidth
              value={donation.amount}
              onChange={handleChange}
              margin="normal"
              required
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 2,
              }}
            >
              {/* <Button
                variant="outlined"
                color="secondary"
                onClick={handleConvert}
              >
                המרה
              </Button> */}

              <Button //Form submission button
                variant="contained"
                type="submit"
                sx={{
                  backgroundColor: "black",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "#333", // גוון כהה יותר בהצבעה
                  },
                }}
              >
                תרום
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
