import { useState } from "react";
import { useNavigate } from "react-router";

export default function CreatePage() {
  const [name, setName] = useState("");
  const [titel, setTitel] = useState("");
  const [mail, setMail] = useState("");
  const [image, setImage] = useState("");

  const navigate = useNavigate();

  function handleCancel() {
    navigate(-1);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newUser = {
      id: crypto.randomUUID(),
      name: name,
      title: titel,
      mail: mail,
      image: image,
    };

    console.log(newUser);

    const data = localStorage.getItem("users"); // get the data from local storage
    const usersData = JSON.parse(data) || []; // parse the data from string to javascript array

    usersData.push(newUser); // add the new user to the array
    localStorage.setItem("users", JSON.stringify(usersData)); // save the data to local storage

    navigate("/");
  }

  return (
    <main className="page">
      <h1>Create New User</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Jens Jensen"
          onChange={(e) => setName(e.target.value)}
          
        />
        <label htmlFor="titel">Titel</label>
        <input
          type="text"
          id="titel"
          name="titel"
          placeholder="Lektor"
          onChange={(e) => setTitel(e.target.value)}
          
        />
        <label htmlFor="mail">Mail</label>
        <input
          type="mail"
          id="mail"
          name="mail"
          placeholder="jens.jensen@hotmail.dk"
          onChange={(e) => setMail(e.target.value)}
          
        />
        <label htmlFor="image">Image URL</label>
        <input
          type="url"
          id="image"
          name="image"
          placeholder="JensJensen.png"
          onChange={(e) => setImage(e.target.value)}
          
        />
        <label htmlFor="image-preview"></label>
        <img
          id="image-preview"
          className="image-preview"
          src={
            image
              ? image
              : "https://placehold.co/600x400?text=Paste+an+image+URL"
          }
          alt="Choose an image"
          onError={(e) =>
            (e.target.src =
              "https://placehold.co/600x400?text=Error+loading+image")
          }
        />
        <div className="btns">
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button>Create</button>
        </div>
      </form>
    </main>
  );
}
