import React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styles } from './styles';
import { footerData, LogoDataFooter } from './static';
import { FONT_FAMILY } from '../../config/font';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';


function Footer() {
  return (
    <>
      <Box sx={{ backgroundColor: '#10121A' }}>
        <Box sx={{ padding: "20px", py: "4rem", borderBottom: "1px solid grey" }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            sx={{
              justifyContent: { xs: "center", md: "space-between" },
              alignItems: { xs: "center", md: "flex-start" },
              py: "10px",
              px: "3rem",
            }}
          >
            <Stack sx={{ alignItems: { xs: "center", md: "flex-start" } }}>
              <Box sx={{ ...styles.LogoFlexFooter }}>
                <Typography sx={{ ...styles.LogoTextFooter }} variant="body1" color="#fff">
                  Karissa
                </Typography>
                <img style={{ width: '60px' }} src="/logo/karissaLogo.png" alt="karissa-logo" />
              </Box>
              <Box sx={{ pt: "7px", textAlign: { xs: "center", md: "left" } }}>
                {LogoDataFooter.map((item, index) => (
                  <Stack direction="row" key={index} sx={{ px: "1rem", py: "10px", justifyContent: { xs: "center", md: "flex-start" } }}>
                    {item.icon}
                    <Typography color="#fff" sx={{ ...styles.FooterDetail }}>{item.details}</Typography>
                  </Stack>
                ))}
                <Stack
                  direction="row"
                  sx={{ justifyContent: { xs: "center", md: "flex-start" }, alignItems: "center", px: "9px", py: "10px" }}
                >
                  <FacebookOutlinedIcon sx={{ fontSize: "20px", color: "grey", mx: 1 }} />
                  <TwitterIcon sx={{ fontSize: "20px", color: "grey", mx: 1 }} />
                  <InstagramIcon sx={{ fontSize: "20px", color: "grey", mx: 1 }} />
                  <LinkedInIcon sx={{ fontSize: "20px", color: "grey", mx: 1 }} />
                </Stack>
              </Box>
            </Stack>
            {footerData.map((column, index) => (
              <Box
                key={index}
                sx={{
                  pt: "1.7rem",
                  textAlign: { xs: "center", md: "left" },
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "center", md: "flex-start" }
                }}
              >
                <Typography variant="body1" color="white">
                  {column.title}
                </Typography>
                <Box sx={{ pt: "10px" }}>
                  {column.items.map((item, itemIndex) => (
                    <Typography key={itemIndex} sx={{ ...styles.FooterItemsTxt }} color="white" display="block">
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
        <Box>
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="center"
            sx={{ py: "1rem", alignItems: "center", px: { xs: "1rem", md: "2.3rem" }, textAlign: { xs: "center", md: "left" } }}
          >
            <Typography sx={{ fontSize: "13px", py: "1rem", fontFamily: FONT_FAMILY.secondary }} color="#fff">
              <b>Karissa-YF </b> Powered by Advanztek Copyright &copy; 2024. All rights reserved.
            </Typography>
          </Stack>
        </Box>
      </Box>
    </>
  );
}

export default Footer;
