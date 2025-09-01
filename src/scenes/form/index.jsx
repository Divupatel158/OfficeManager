import { Box, Button, TextField } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";



const initialValues = {
  fullname: "",
  userid: "",
  email: "",
  password: "",
  confirmpassword: "",
  role: "",
  department: "",
  age: "",
  phone: "",
  address: "",
  city: "",
  zipCode: "",
  country: ""
};
const phoneRegExp = /^\+?([0-9]{2})\)?[-. ]?([0-9]{4})[-. ]?([0-9]{4})$/;
const userSchema = yup.object().shape({
  fullname: yup.string().required("Name is required"),
  userid: yup.string().required("User ID is required"),
  email: yup.string().email("Email is invalid").required("Email is required"),
  password: yup.string().required("Password is required"),
  confirmpassword: yup.string().required("Confirm Password is required"),
  role: yup.string().required("Role is required"),
  department: yup.string().required("Department is required"),
  age: yup.number().required("Age is required"),
  phone: yup
    .string()
    .matches(phoneRegExp, "Invalid phone number")
    .required("Phone is required"),
  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
  country: yup.string().required("Country is required"),
  zipCode: yup.string().required("Zip Code is required"),
});
const Form = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = async (values) => {
    
    console.log(values);
    const response = await fetch("http://localhost:5003/ofc/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values.fullname,
        userid: values.userid,
        email: values.email,
        password: values.password,
        age: values.age,
        phone: values.phone,
        access: values.role,
        department: values.department,
        address: values.address,
        city: values.city,
        country: values.country,
        zipCode: values.zipCode,
      }),
    });
    const data = await response.json();
    if (data.success) {
  alert("User created successfully");
} else {
  const errorMsg = data.errors ? JSON.stringify(data.errors) : data.message || "Registration failed";
  alert(errorMsg);
}
  };
  return (
    <Box m="20px">
      <Header title="Create User" subtitle="Create a new user Profile" />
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
                label="Full Name"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.fullname}
                name="fullname"
                error={!!touched.fullname && !!errors.fullname}
                helperText={touched.fullname && errors.fullname}
                sx={{ gridColumn: "span 3"}}
              />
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
                type="email"
                label="Email"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.email}
                name="email"
                error={!!touched.email && !!errors.email}
                helperText={touched.email && errors.email}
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
                sx={{ gridColumn: "span 3" }}
                />
              <TextField
                fullWidth
                variant="filled"
                type="password"
                label="Confirm new Password"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.confirmpassword}
                name="confirmpassword"
                error={!!touched.confirmpassword && !!errors.confirmpassword}
                helperText={touched.confirmpassword && errors.confirmpassword}
                sx={{ gridColumn: "span 3" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Role"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.role}
                name="role"
                error={!!touched.role && !!errors.role}
                helperText={touched.role && errors.role}
                sx={{ gridColumn: "span 3" }}
                />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Department"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.department}
                name="department"
                error={!!touched.department && !!errors.department}
                helperText={touched.department && errors.department}
                sx={{ gridColumn: "span 3" }}
                />
              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Age"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.age}
                name="age"
                error={!!touched.age && !!errors.age}
                helperText={touched.age && errors.age}
                sx={{ gridColumn: "span 3" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="tel"
                label="Phone"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.phone}
                name="phone"
                error={!!touched.phone && !!errors.phone}
                helperText={touched.phone && errors.phone}
                sx={{ gridColumn: "span 3" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Address"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.address}
                name="address"
                error={!!touched.address && !!errors.address}
                helperText={touched.address && errors.address}
                sx={{ gridColumn: "span 6" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="City"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.city}
                name="city"
                error={!!touched.city && !!errors.city}
                helperText={touched.city && errors.city}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth 
                variant="filled"
                type="text"
                label="Country"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.country}
                name="country"
                error={!!touched.country && !!errors.country}
                helperText={touched.country && errors.country}
                sx={{ gridColumn: "span 2" }}
                />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Zip Code"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.zipCode}
                name="zipCode"
                error={!!touched.zipCode && !!errors.zipCode}
                helperText={touched.zipCode && errors.zipCode}
                sx={{ gridColumn: "span 2" }}
              />
            </Box>
            <Box  display="flex" justifyContent="flex-end" mt="20px">
                <Button type="submit" variant="contained" color="secondary" sx={{padding:"15px 20px", fontSize:"18px"}}>Create New User</Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default Form;
