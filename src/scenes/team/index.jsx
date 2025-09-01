import { useState, useEffect } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
// import IconButton from "@mui/material/IconButton";
import Header from "../../components/Header";

const Team = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const userrole = JSON.parse(sessionStorage.getItem("user")).user.access;
  const userdept = JSON.parse(sessionStorage.getItem("user")).user.department;
  const [userData, setUserData] = useState([
    { id: "", userid: "", name: "", email: "", age: "", phone: "", access: "" },
  ]);
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `http://localhost:5003/ofc/user/getusers`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const result = await response.json();
        let uid = 1;
        const formattedData = result.data.map((user) => ({
          id: uid++,
          userid: user.userid,
          name: user.name,
          email: user.email,
          age: user.age,
          phone: user.phone,
          department: user.department,
          access: user.access,
        }));
        setUserData(formattedData);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, []);
  const handleDelete = (userid) => {
    const response = fetch(`http://localhost:5003/ofc/user/deleteuser`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userid: userid,
      }),
    });
    response
      .then((data) => data.json())
      .then((data) => {
        if (data.success) {
          alert("User deleted successfully");
          // fetchUserData();
          setUserData(userData.filter((user) => user.userid !== userid));
        } else {
          alert(data.errors);
        }
      });
  };
  const handleUpdate = (userid) => {
    console.log(userid);
  };

  const columns = [
    { field: "id", headerName: "ID" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "age",
      headerName: "Age",
      type: "number",
      headerAlign: "left",
      align: "left",
    },
    { field: "phone", headerName: "Phone", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "department", headerName: "Department", flex: 1 },
    {
      field: "access",
      headerName: "Role",
      flex: 0.5,
      renderCell: ({ row: { access } }) => {
        return (
          <Box
            width="100%"
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Box
              key={access}
              width="100%"
              p="5px"
              borderRadius="10px"
              display="flex"
              justifyContent="center"
              alignItems="center"
              backgroundColor={
                access === "Admin"
                  ? colors.redAccent[500]
                  : access === "Manager"
                  ? colors.blueAccent[500]
                  : colors.greenAccent[500]
              }
            >
              {access === "Admin" ? (
                <AdminPanelSettingsOutlinedIcon />
              ) : access === "Manager" ? (
                <SecurityOutlinedIcon />
              ) : (
                <LockOpenOutlinedIcon />
              )}
              <Typography color={colors.gray[100]} sx={{ ml: "5px" }}>
                {access}
              </Typography>
            </Box>
          </Box>
        );
      },
    },

    {
      field: "delete",
      headerName: "Delete",
      flex: 0.3,
      renderCell: ({ row: { userid } }) => {
        return (
          <Box
            width="100%"
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Box
              width="100%"
              p="2px"
              borderRadius="10px"
              display="flex"
              justifyContent="center"
              alignItems="center"
              backgroundColor={colors.redAccent[500]}
              onClick={() => handleDelete(userid)}
            >
              <Typography>
                <DeleteOutlineOutlinedIcon />
              </Typography>
            </Box>
          </Box>
        );
      },
    },
    {
      field: "edit",
      headerName: "Edit",
      flex: 0.3,
      renderCell: ({ row: { userid } }) => {
        return (
          <Box
            width="100%"
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Box
              width="100%"
              p="2px"
              borderRadius="10px"
              display="flex"
              justifyContent="center"
              alignItems="center"
              backgroundColor={colors.blueAccent[500]}
              onClick={() => handleUpdate(userid)}
            >
              <Typography>
                <EditOutlinedIcon />
              </Typography>
            </Box>
          </Box>
        );
      },
    },
  ];

  return (
    <Box m="20px">
      <Header title="Team" subtitle="Manage your team" />
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { borderBottom: "none" },
          "& .name-column--cell": { color: colors.greenAccent[300] },
          "& .MuiDataGrid-columnHeader": {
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
        <DataGrid
          rows={
            userrole==="Admin"?
            userData : userData.filter((user) => user.access==="Employee" && userdept === user.department)
          }
          columns={columns}
        />
      </Box>
    </Box>
  );
};

export default Team;
