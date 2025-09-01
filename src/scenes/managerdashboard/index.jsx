
import { Box, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import StatBox from "../../components/StatBox";
import EmailIcon from "@mui/icons-material/Email";
const MDashboard = () => {
  
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
//   const userdata = JSON.parse(sessionStorage.getItem("user"));

  return (
    <>
      {/* row 1 */}
      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="130px"
        gap="20px"
      >
        <Box
          gridColumn="span 4"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="8,456"
            subtitle="Emails Sent"
            progress="0.75"
            increse="+14"
            icon={
              <EmailIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 2"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
        
        </Box>
        <Box
          gridColumn="span 2"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          
        </Box>
        <Box
          gridColumn="span 4"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          
        </Box>

        {/* row 2 */}
        <Box
          gridColumn="span 6"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          
        </Box>
        <Box
          gridColumn="span 6"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          overflow="auto"
        >
          
        </Box>
        
        {/* row 3 */}
        <Box 
        gridColumn="span 6" 
        gridRow="span 2"
        backgroundColor={colors.primary[400]}
        p="30px"
        >
            
        </Box>

        <Box 
        gridColumn="span 6" 
        gridRow="span 2"
        backgroundColor={colors.primary[400]}
        >
            
        </Box>
        {/* end */}
      </Box>
    </>
  );
};
export default MDashboard;
