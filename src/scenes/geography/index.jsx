import { Box} from "@mui/material";
import Header from "../../components/Header";
import Geographychart from "../../components/Geographychart";
import { tokens } from "../../theme";
import { useTheme } from "@mui/material";

const Geography =()=>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    return(<Box m="20px">
        <Header title="Geography Chart " subtitle="Simple Geography Chart"/>
        <Box height="70vh" border={`1px solid ${colors.gray[100]}`} borderRadius="4px">
        <Geographychart/>
        </Box>
    </Box>)
}   

export default Geography