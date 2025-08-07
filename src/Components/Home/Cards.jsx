import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardMedia from '@mui/material/CardMedia';
import { styles } from '../../Pages/Public/Home/styles';
import { green, red, yellow } from '@mui/material/colors';
import LaunchIcon from '@mui/icons-material/Launch';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import Button from '@mui/material/Button';

export default function Cards({ cardsData }) {
  return (
    <>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        sx={{
          justifyContent: 'center',
          px: { xs: "1rem", md: "4rem", },
        }}
        data-aos="fade-up"
      >

        {cardsData.map((card, index) => (
          <Card key={index} sx={{ ...styles.CardContainer, }}>
            <CardMedia
              component="img"
              height="180"
              image={card.src}
              alt="card-img"
            />
            <CardContent sx={{ px: 0, py: "1.5rem" }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography sx={{ ...styles.CardFirstTxt }} variant="body1">
                  {card.firstTxt.length > 30 ? `${card.firstTxt.slice(0, 30)}...` : card.firstTxt}
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center', pt: "5px" }}>
                <Typography sx={{ ...styles.CardDescTxt }}>
                  {card.descTxt.length > 100 ? `${card.descTxt.slice(0, 100)}...` : card.descTxt}
                </Typography>
              </Box>
              <Box sx={{ mt: '3rem', border: '1px solid whitesmoke', position: 'relative' }}>
                <Box sx={{ border: `2px solid ${yellow[600]}`, width: '50px', top: '-1.5px', transform: 'translateX(-50%)', left: "50%", right: 0, position: 'absolute' }}></Box>
              </Box>
              <Box>
                <Stack direction="row" sx={{ px: '1rem', pt: '15px', justifyContent: 'space-between', alignItems: 'center' }}>
                  <HubOutlinedIcon sx={{ cursor: 'pointer', color: red[700], fontSize: '17px' }} />
                  <LaunchIcon sx={{ cursor: 'pointer', color: green[600], fontSize: '17px' }} />
                </Stack>
              </Box>
            </CardContent>
          </Card>
        ))}

      </Stack>
      <Stack direction="row" sx={{ justifyContent: "center", py: { xs: '2rem', md: '3rem' } }}>
        <Button variant='contained' sx={{  ...styles.cardsBtn }}>View more</Button>
      </Stack>
    </>
  )
}