import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { tokens } from "../../theme";
import { useTheme } from "@mui/material";

const initialValues = {
    userid : "",
    leavetype : "",
    Fromdate : "",
    Todate : "",
    reason : "",
    notes : "",
};
const userSchema = yup.object().shape({
    userid: yup.string().required("User ID is required"),
    leavetype: yup.string().required("Leave Type is required"),
    Fromdate: yup.string().required("Leave Date is required"),
    Todate: yup.string().required("Leave Date is required"),
    reason: yup.string().required("Reason is required"),
    notes: yup.string().required("Notes is required"),
});


const Leaves = () => {
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const [openCreate,setOpenCreate] = useState(false);
    const userid = JSON.parse(sessionStorage.getItem("user")).user.userid;
    const [leaves,setLeaves] = useState([]);
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    
    useEffect(() => {
    const leavedata = async() => {
        const response = await fetch("http://localhost:5003/ofc/user/getleaves", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        const result = await response.json();
        setLeaves(result.data);
        console.log(result.data);
        // console.log(userid);
    }
    leavedata();
    }, []);
    const handleFormSubmit = async (values) => {
        console.log(values);
        const response = await fetch("http://localhost:5003/ofc/user/leave", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                userid: values.userid,
                leavetype: values.leavetype,
                Fromdate: values.Fromdate,
                Todate: values.Todate,
                reason: values.reason,
                notes: values.notes,
            }),
        });
        const data = await response.json();
        if (data.success) {
            alert("Leave created successfully");
            setOpenCreate(false);
            window.location.reload();
        } else {
            const errorMsg = data.errors ? JSON.stringify(data.errors) : data.message || "Leave failed";
            alert(errorMsg);
        }
    };
    return (
        <Box m="20px">
        <Modal open={openCreate} onClose={() => setOpenCreate(false)}>
            <Box
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    bgcolor: "background.paper",
                    boxShadow: 24,
                    p: 4,
                }}
            >
            <Formik
                onSubmit={handleFormSubmit}
                initialValues={initialValues}
                validationSchema={userSchema}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                }) => (
                    <form onSubmit={handleSubmit}>
                        <Box
                            display="grid"
                            gap="30px"
                            gridTemplateColumns="repeat(6, minmax(0, 1fr))"
                            sx={{
                                "& >div": { gridColumn: isNonMobile ? undefined : "span 4" },
                            }}
                        >
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="User ID"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.userid}
                                name="userid"
                                error={!!touched.userid && !!errors.userid}
                                helperText={touched.userid && errors.userid}
                                sx={{ gridColumn: "span 3" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Leave Type"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.leavetype}
                                name="leavetype"
                                error={!!touched.leavetype && !!errors.leavetype}
                                helperText={touched.leavetype && errors.leavetype}
                                sx={{ gridColumn: "span 3" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="date"
                                label="From Date"
                                InputLabelProps={{ shrink: true }}
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.Fromdate}
                                name="Fromdate"
                                error={!!touched.Fromdate && !!errors.Fromdate}
                                helperText={touched.Fromdate && errors.Fromdate}
                                sx={{ gridColumn: "span 3" }}
                            />
                            <TextField
                                fullWidth 
                                variant="filled"
                                type="date"
                                label="To Date"
                                InputLabelProps={{ shrink: true }}
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.Todate}
                                name="Todate"
                                error={!!touched.Todate && !!errors.Todate}
                                helperText={touched.Todate && errors.Todate}
                                sx={{ gridColumn: "span 3" }}
                                />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Reason"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.reason}
                                name="reason"
                                error={!!touched.reason && !!errors.reason}
                                helperText={touched.reason && errors.reason}
                                sx={{ gridColumn: "span 6" }}
                            />
                            <TextField
                                fullWidth
                                variant="filled"
                                type="text"
                                label="Notes"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                value={values.notes}
                                name="notes"
                                error={!!touched.notes && !!errors.notes}
                                helperText={touched.notes && errors.notes}
                                sx={{ gridColumn: "span 6" }}
                            />
                        </Box>
                        <Box display="flex" justifyContent="flex-end" mt="20px">
                            <Button type="submit" variant="contained" color="secondary" sx={{ padding: "15px 20px", fontSize: "18px" }}>Send Leave</Button>
                        </Box>
                    </form>
                )}
            </Formik>
            </Box>
        </Modal>
            <Header title="Leaves" subtitle="Manage your leaves" />
            <Typography variant="h6">Leave Details</Typography>
            <Button variant="contained" color="secondary" sx={{ padding: "15px 20px", fontSize: "18px" }} onClick={() => setOpenCreate(true)}>Create New Leave</Button>
            <Box sx={{ mt: 2,display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:"20px"}}>
                {leaves.map((leave) => (
                    userid === leave.userid ?
                    <Box sx={{ gridColumn:"span 2",display:"flex",flexDirection:"column",alignItems:"center",margin:"20px 0",padding:"10px",backgroundColor:colors.greenAccent[300],borderRadius:"5px"}}>
                        <Typography variant="h6">{leave.userid}</Typography>
                        <Typography variant="h6">{leave.leavetype}</Typography>
                        <Typography variant="h6">{new Date(leave.Fromdate).toLocaleDateString()}</Typography>
                        <Typography variant="h6">{new Date(leave.Todate).toLocaleDateString()}</Typography>
                        <Typography variant="h6">{leave.reason}</Typography>
                        <Typography variant="h6">{leave.notes}</Typography>
                    </Box>:null
                ))}
            </Box>
        </Box>
    );
};  
export default Leaves;