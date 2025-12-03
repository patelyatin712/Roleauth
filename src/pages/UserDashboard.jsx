import { Edit } from "lucide-react";
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import UserEdit from "./UserEdit";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setUser, userLogeddata } from "../store/loginSlice";

function UserDashboard() {
  const navigate = useNavigate();
  const [userEditData, setuserEditData] = useState(null);
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  const users = JSON.parse(localStorage.getItem("users"));

  const logedUserData = useSelector(userLogeddata);
  const dispatch = useDispatch();

  const handleEdit = (user) => {
    setuserEditData(user);
  };

  useEffect(() => {
    // const user = JSON.parse(localStorage.getItem("loggedUser"));
  }, []);
  const OnUpdated = (originalData, updatedValues) => {
    if (updatedValues)
      localStorage.setItem("loggedUser", JSON.stringify(updatedValues));
    dispatch(
      setUser({
        user: updatedValues,
        token: "123",
      })
    );
    const updatedUsers = users.map((u) =>
      u.email === originalData.email ? { ...u, ...updatedValues } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    toast.success("User updated successfully");
    setuserEditData(null);
  };
  const handleLogOut = () => {
    localStorage.removeItem("accessToke");
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };
  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {user?.email}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Role : {user.role}
          </Typography>
        </CardContent>
        <CardActions>
          <Button
            onClick={() => {
              handleEdit(user);
            }}
            size="small"
          >
            Edit
          </Button>
          <Button type="button" onClick={handleLogOut} size="small">
            Logout
          </Button>
          {/* <Button size="small">Learn More</Button> */}
        </CardActions>
      </Card>
      {userEditData && (
        <UserEdit userData={userEditData} OnUpdated={OnUpdated} />
      )}
    </>
  );
}
export default UserDashboard;
