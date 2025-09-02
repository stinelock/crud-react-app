import { useEffect, useState } from "react";
import User from "../components/User";

export default function HomePage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers();

    async function getUsers() {
      const data = localStorage.getItem("users"); // get the data from local storage
      let usersData = []; // parse the data from string to javascript array

      if (data) {
        usersData = JSON.parse(data);
      } else {
        usersData = await fetchUsers();
      }

      console.log(usersData);
      setUsers(usersData);

      usersData.sort((user1, user2) => user1.name.localeCompare(user2.name));
    }
  }, []);

  async function fetchUsers() {
    const response = await fetch(
      "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json"
    ); // fetch the data from the API

    console.log("Respons status:", response.status);
    const data = await response.json(); // parse the data from string to javascript array

    localStorage.setItem("users", JSON.stringify(data)); // save the data to local storage
    return data; // set the data to the state}
  }

  return (
    <main className="page">
      <section className="grid">
        {users.map((user) => (
          <User key={user.id} user={user} />
        ))}
      </section>
    </main>
  );
}
