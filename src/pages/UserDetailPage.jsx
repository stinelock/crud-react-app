import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import User from "../components/User";

export default function UpdatePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState({});

  useEffect(() => {
    const data = localStorage.getItem("users");
    const usersData = JSON.parse(data) || [];
    const user = usersData.find((user) => user.id === id);

    console.log(user);
    setUser(user);
  }, [id]);

  function showUpdate() {
    navigate(`/users/${id}/update`);
  }

  function showDeleteDialog() {
    const shouldDelete = window.confirm(`Do you want to delete "${user.name}"?`);

    if (shouldDelete){
        deleteUser();
    }
  }

  async function deleteUser() {
    const data= localStorage.getItem("users");
    const usersData = JSON.parse(data) || [];
    const updatedUsers = usersData.filter((user) => user.id !== id); // beholder alle brugere der ikke matcher id fra params

    localStorage.setItem("users", JSON.stringify(updatedUsers)); // gemmer den opdaterede liste i local storage
    navigate("/"); // navigerer tilbage til forsiden
  }


  return (
    <div id="user-page" className="page">
      <div className="container">
        <h1>{user.name}</h1>
        <User user={user} />
        <div className="btns">
          <button className="btn-cancel" onClick={showDeleteDialog}>Delete</button>
          <button onClick={showUpdate}>Update User</button>
        </div>
      </div>
    </div>
  );
}
