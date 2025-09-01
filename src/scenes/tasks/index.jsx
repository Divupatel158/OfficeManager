import{ useState } from "react";
import {Box,Typography,useTheme,Button,TextField,Select,MenuItem,Modal,InputLabel,FormControl} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Header from "../../components/Header";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";

const Tasks = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const [openView, setOpenView] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  const handleCloseView = () => setOpenView(false);
  const handleCloseCreate = () => setOpenCreate(false);

  const initialValues = {
    taskname: "",
    taskdetails: "",
    priority: "",
    duedate: "",
    assignedto: "",
  };

  const userSchema = yup.object().shape({
    taskname: yup.string().required("Task Name is required"),
    taskdetails: yup.string().required("Task Details is required"),
    priority: yup.string().required("Priority is required"),
    duedate: yup.string().required("Due Date is required"),
    assignedto: yup.string().required("Assigned To is required"),
  });

  const handleFormSubmit = async (values) => {
    console.log("Task Submitted:", values);
    handleCloseCreate();
  };

  const handleDelete = (taskid) => console.log("Delete", taskid);
  const handleUpdate = (taskid) => console.log("Update", taskid);
  const [taskView,setTaskView] = useState({taskname:"",taskdetails:""});
  const handleView = (taskid,taskname,taskdetails) => {
    console.log("View", taskid);
    setOpenView(true);
    setTaskView({taskname:taskid,taskdetails:taskname});
  };

  const columns = [
    { field: "id", headerName: "ID" },
    { field: "taskid", headerName: "Task ID" },
    {
      field: "taskname",
      headerName: "Task Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "duedate", headerName: "Due Date", flex: 1 },
    { field: "priority", headerName: "Priority", flex: 1 },
    { field: "status", headerName: "Status", flex: 1 },
    { field: "assignedto", headerName: "Assigned To", flex: 1 },
    {
      field: "view",
      headerName: "View Task",
      flex: 0.3,
      renderCell: ({ row: { taskid, taskname,taskdetails } }) => (
        <Box height="100%" display= "flex" justifyContent="center" alignItems="center">
        <Box
          width="100%"
          p="4px"
          borderRadius="10px"
          display="flex"
          justifyContent="center"
          alignItems="center"
          backgroundColor={colors.greenAccent[500]}
          onClick={() => handleView(taskid,taskname,taskdetails)}
          sx={{ cursor: "pointer" }}
        >
          <RemoveRedEyeIcon />
        </Box>
        </Box>
      ),
    },
    {
      field: "edit",
      headerName: "Edit Task",
      flex: 0.3,
      renderCell: ({ row: { taskid } }) => (
        <Box height="100%" display= "flex" justifyContent="center" alignItems="center">
        <Box
          width="100%"
          p="4px"
          borderRadius="10px"
          display="flex"
          justifyContent="center"
          alignItems="center"
          backgroundColor={colors.blueAccent[500]}
          onClick={() => handleUpdate(taskid)}
          sx={{ cursor: "pointer" }}
        >
          <EditOutlinedIcon />
        </Box>
        </Box>
      ),
    },
    {
      field: "delete",
      headerName: "Delete",
      flex: 0.3,
      renderCell: ({ row: { taskid } }) => (
        <Box height="100%" display= "flex" justifyContent="center" alignItems="center">
        <Box
          width="100%"
          p="4px"
          borderRadius="10px"
          display="flex"
          justifyContent="center"
          alignItems="center"
          backgroundColor={colors.redAccent[500]}
          onClick={() => handleDelete(taskid)}
          sx={{ cursor: "pointer" }}
        >
          <DeleteOutlineOutlinedIcon />
        </Box>
        </Box>
      ),
    },
  ];

  const rows = [
    {
      id: 1,
      taskid: "1",
      taskname: "Task 1",
      duedate: "26-05-2025",
      priority: "High",
      status: "Not Started",
      assignedto: "User 1",
    },
    {
      id: 2,
      taskid: "2",
      taskname: "Task 2",
      duedate: "27-05-2025",
      priority: "Medium",
      status: "In Progress",
      assignedto: "User 2",
    },
    {
      id: 3,
      taskid: "3",
      taskname: "Task 3",
      duedate: "28-05-2025",
      priority: "Low",
      status: "Completed",
      assignedto: "User 3",
    },
  ];

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Tasks" subtitle="Manage your tasks" />
        <Button
          variant="contained"
          color="secondary"
          sx={{ padding: "15px 20px", fontSize: "18px" }}
          onClick={() => setOpenCreate(true)}
        >
          Create New Task
        </Button>
      </Box>

      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { borderBottom: "none" },
          "& .name-column--cell": { color: colors.greenAccent[300] },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            backgroundColor: colors.blueAccent[700],
            borderTop: "none",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: colors.blueAccent[900],
          },
        }}
      >
        <DataGrid rows={rows} columns={columns} />
      </Box>

      {/* View Task Modal */}
      <Modal open={openView} onClose={handleCloseView}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6">{taskView.taskname}</Typography>
          <Typography sx={{ mt: 2 }}>
            {taskView.taskdetails}  
          </Typography>
        </Box>
      </Modal>

      {/* Create Task Modal */}
      <Modal open={openCreate} onClose={handleCloseCreate}>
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
          <Typography variant="h4" gutterBottom>
            Create New Task
          </Typography>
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
                  gap="20px"
                  gridTemplateColumns="repeat(6, 1fr)"
                  sx={{
                    "& > div": { gridColumn: isNonMobile ? undefined : "span 6" },
                  }}
                >
                  <TextField
                    fullWidth
                    variant="filled"
                    label="Task Name"
                    name="taskname"
                    value={values.taskname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!touched.taskname && !!errors.taskname}
                    helperText={touched.taskname && errors.taskname}
                    sx={{ gridColumn: "span 6" }}
                  />
                  <TextField
                    fullWidth
                    variant="filled"
                    label="Task Details"
                    name="taskdetails"
                    value={values.taskdetails}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!touched.taskdetails && !!errors.taskdetails}
                    helperText={touched.taskdetails && errors.taskdetails}
                    sx={{ gridColumn: "span 6" }}
                  />
                  <FormControl fullWidth sx={{ gridColumn: "span 3" }}>
                    <InputLabel>Priority</InputLabel>
                    <Select
                      variant="filled"
                      name="priority"
                      value={values.priority}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={!!touched.priority && !!errors.priority}
                    >
                      <MenuItem value="Low">Low</MenuItem>
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="High">High</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    fullWidth
                    variant="filled"
                    label="Due Date"
                    name="duedate"
                    type="date"
                    value={values.duedate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!touched.duedate && !!errors.duedate}
                    helperText={touched.duedate && errors.duedate}
                    InputLabelProps={{ shrink: true }}
                    sx={{ gridColumn: "span 3" }}
                  />
                  <TextField
                    fullWidth
                    variant="filled"
                    label="Assigned To"
                    name="assignedto"
                    value={values.assignedto}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!touched.assignedto && !!errors.assignedto}
                    helperText={touched.assignedto && errors.assignedto}
                    sx={{ gridColumn: "span 6" }}
                  />
                </Box>
                <Box display="flex" justifyContent="flex-end" mt="20px">
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    sx={{ padding: "10px 25px", fontSize: "16px" }}
                  >
                    Generate Task
                  </Button>
                </Box>
              </form>
            )}
          </Formik>
        </Box>
      </Modal>
    </Box>
  );
};

export default Tasks;
