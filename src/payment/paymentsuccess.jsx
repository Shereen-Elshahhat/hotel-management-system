import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useNavigate, useParams } from "react-router-dom";

const steps = ["Booking Details", "Payment", "Payment Success"];

function PaymentSuccess(){
    const navigate = useNavigate();
    const { id } = useParams();
    
    return(
      <>
      <Container maxWidth="md" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 5, borderRadius: 3, textAlign: "center" }}>
        
        {/* Stepper */}
        <Stepper activeStep={2} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel StepIconComponent={CheckCircleIcon}>
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Success Icon */}
        <CheckCircleIcon
          sx={{ fontSize: 80, color: "green", mb: 2 }}
        />

        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Payment Successful 🎉
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your booking has been confirmed successfully.
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate(`/portal/booking/${id}`)}
        >
          View Booking
        </Button>
      </Paper>
    </Container>
      </>
    )
}
export default PaymentSuccess;