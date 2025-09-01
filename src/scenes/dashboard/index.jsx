import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import StatBox from "../../components/StatBox";
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import LineChart from "../../components/Linechart";
import BarChart from "../../components/Barchart";
import Geographychart from "../../components/Geographychart";
import ProgressCircle from "../../components/ProgressCircle";
import { useEffect, useState } from "react";
import MDashboard from "../managerdashboard";
import EDashboard from "../employeedashboard";
// import { mockTransactions } from "../../data/mockData";

const Dashboard = () => {
  
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const userdata = JSON.parse(sessionStorage.getItem("user"));
  const [attend, setAttend] = useState([]);

  useEffect(() => {
  const getatt = async () => {
    const response = await fetch(`http://localhost:5003/ofc/user/getattendence`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    setAttend(data.attendance);
    console.log(data.attendance);
  };
  getatt();

  }, []);
  return (
    <Box m="20px"  >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title={`${userdata.user.access==="Admin"?"Admin":userdata.user.access==="Manager"?"Manager":"Employee"} Dashboard`}
         subtitle={`Welcome to your dashboard ${userdata.user.name}`} />
        <Box>
          <Button
            sx={{
              backgroundColor: colors.blueAccent[700],
              color: colors.gray[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
            }}
          >
            <DownloadOutlinedIcon sx={{ mr: "10px" }} />
            Download Report
          </Button>
        </Box>
      </Box>
      {/* row 1 */}
      {userdata.user.access ==="Admin" ?
      <>
      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="130px"
        gap="20px"
      >
        <Box
          gridColumn="span 3"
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
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="23,232"
            subtitle="Sales obtained"
            progress="0.5"
            increse="+21"
            icon={
              <PointOfSaleIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="8,456"
            subtitle="New Users"
            progress="0.6"
            increse="+5"
            icon={
              <PersonAddIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="949,818"
            subtitle="Traffic inbound"
            progress="0.9"
            increse="+43"
            icon={
              <TrafficIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />
        </Box>

        {/* row 2 */}
        <Box
          gridColumn="span 8"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          <Box
            mt="25px"
            p="0 30px"
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                variant="h5"
                fontWeight="600"
                color={colors.gray[100]}
              >
                Revenue Generated
              </Typography>
              <Typography
                variant="h3"
                fontWeight="bold"
                color={colors.greenAccent[500]}
              >
                $91,234,567
              </Typography>
            </Box>
            <Box>
              <IconButton>
                <DownloadOutlinedIcon
                  sx={{ fontSize: "26px", color: colors.greenAccent[500] }}
                />
              </IconButton>
            </Box>
          </Box>

          <Box height="250px" mt="-20px">
            <LineChart isDashboard={true} />
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          overflow="auto"
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            borderBottom={`4px solid ${colors.primary[500]}`}
            color={colors.gray[100]}
            p="15px"
          >
            <Typography color={colors.gray[100]} variant="h5" fontWeight={600}>
              Today's attendence
            </Typography>
          </Box>
          {attend.map((transaction, i) => (
            <Box
              key={`${transaction.date}`}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              borderBottom={`1px solid ${colors.gray[100]}`}
              p="15px"
            >
              <Box>
                <Typography
                  color={colors.greenAccent[500]}
                  variant="h5"
                  fontWeight={600}
                >
                  {transaction.userid}
                </Typography>
                <Typography color={colors.gray[100]}>
                  {transaction.user}
                </Typography>
              </Box>
              <Box color={colors.gray[100]}>{new Date(transaction.date).toLocaleDateString()}</Box>
              <Box
                backgroundColor={colors.greenAccent[500]}
                p="5px 10px"
                borderRadius="4px"
              >
                {new Date(transaction.time).toLocaleTimeString()}
              </Box>
            </Box>
          ))}
        </Box>
        
        {/* row 3 */}
        <Box 
        gridColumn="span 4" 
        gridRow="span 2"
        backgroundColor={colors.primary[400]}
        p="30px"
        >
            <Typography variant="h5" fontWeight="600" >Campaign</Typography>
            <Box display="flex" flexDirection="column" alignItems="center" mt="25px">
                <ProgressCircle size="125"/>
                <Typography variant="h5" color={colors.greenAccent[500]} sx={{ mt:"15px"}}>
                    $91,234,567 Revenue Generated
                </Typography>
                <Typography variant="h5" fontWeight="600" >Includes extra miscexpenditure and costs</Typography>

            </Box>
        </Box>

        <Box 
        gridColumn="span 4" 
        gridRow="span 2"
        backgroundColor={colors.primary[400]}
        >
            <Typography variant="h5" fontWeight="600" sx={{p:"30px 30px 0 30px"}} >Sales Quantity</Typography>
            <Box height="250px" mt="-20px">
                <BarChart isDashboard={true} />
            </Box>
        </Box>

        <Box 
        gridColumn="span 4" 
        gridRow="span 2"
        backgroundColor={colors.primary[400]}
        p="30px"
        >
            <Typography variant="h5" fontWeight="600" sx={{mb:"15px"}} >Geography Based Traffic</Typography>
            <Box height="200px">
                <Geographychart isDashboard={true} />
            </Box>
        </Box>
        {/* end */}
      </Box>
      </> : userdata.user.access==="Manager"? <MDashboard />:<EDashboard />}
    </Box>
  );
};
export default Dashboard;
