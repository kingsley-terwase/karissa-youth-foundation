import React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import {FONT_FAMILY} from "../../config/font";

const TeamsCard = ({imageSrc, title, subtitle}) => {
    return (
        <Card sx={{maxWidth: 345, borderRadius: "1"}}>
            <CardMedia component="img" height="310" image={imageSrc} alt={title} />
            <CardContent sx={{py: "2rem"}}>
                <Typography
                    sx={{fontFamily: FONT_FAMILY.tertiary, pb: "10px", letterSpacing: "0.1rem"}}
                    variant="h5"
                    component="h5"
                >
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {subtitle}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default TeamsCard;
