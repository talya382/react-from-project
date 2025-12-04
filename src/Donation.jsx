import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

const Donation = ({ item, isShekel  }) => {
  return (
    <Card
    sx={{
      maxWidth: 400,
      margin: "16px auto",
      boxShadow: 3,
      borderRadius: 2,
      backgroundColor: "#f9f9f9",
      direction: "rtl",
    }}
  >
    <CardContent>
      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
        שם: {item.name}
      </Typography>
      <Typography>עבור: {item.for}</Typography>
      <Typography>
        סכום: {item.amount} {isShekel ? "₪" : "$"}
      </Typography>
      <Typography color="text.secondary">תאריך: {item.time}</Typography>
    </CardContent>
  </Card>
  );
};

export default Donation;
