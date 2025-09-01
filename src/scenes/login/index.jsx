import { Box, Button, TextField } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";

const initialValues = {
  userid: "",
  password: "",
};
const userSchema = yup.object().shape({
  userid: yup.string().required("User ID is required"),
  password: yup.string().required("Password is required"),
});
const Form = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = async (values) => {
    const attendence = await fetch(`http://localhost:5003/ofc/user/setattendence`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(
        {
          userid: values.userid,
          attendence: "Present",
        }
      ),
    });
    const data2 = await attendence.json();
    console.log(data2);
    console.log(values);
    const response = await fetch(`http://localhost:5003/ofc/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    const data = await response.json();
    console.log(data);
    if (data.success) {
      sessionStorage.setItem("user", JSON.stringify(data));
      window.location.reload();
      console.log(data);
    } else {
      alert(data.errors);
    }
  };
  return (
    <Box m="25vh 25vw">
      <Header title="LOGIN PAGE" subtitle="Login to your account" />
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
                marginTop: "5vh",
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
                sx={{ gridColumn: "span 6" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="password"
                label="Enter new Password"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.password}
                name="password"
                error={!!touched.password && !!errors.password}
                helperText={touched.password && errors.password}
                sx={{ gridColumn: "span 6" }}
              />
            </Box>
            <Box display="flex" justifyContent="flex-end" mt="5vh">
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                sx={{ padding: "15px 40px", fontSize: "18px" }}
              >
                Login
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default Form;
