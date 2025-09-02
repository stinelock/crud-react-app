import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";

export default function UserUpdatePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [name, setName] = useState("");
  const [titel, setTitel] = useState("");
  const [mail, setMail] = useState("");
  const [image, setImage] = useState("");

  //Use Effect henter data, finder den bruger der matcher id fra params og sætter state til den bruger, så formen udfyldes med den brugers data
  useEffect(() => {
    const data = localStorage.getItem("users");
    const userData = JSON.parse(data) || [];
    const user = userData.find((user) => user.id === id);

    setName(user.name);
    setTitel(user.title);
    setMail(user.mail);
    setImage(user.image);
  }, [id]);

  function updateUser(event) {
    event.preventDefault();

    const userToUpdate = {
      name: name,
      title: titel,
      mail: mail,
      image: image,
    };

    const data = localStorage.getItem("users");
    const usersData = JSON.parse(data) || [];
    const updatedUsers = usersData.map((user) => {
      //Hvis user.id er lig med id fra params (det der står i URL'en) så returneres det opdaterede objekt med de øvrige brugere. Ellers retuneres user som den er
      if (user.id === id) {
        return { ...user, ...userToUpdate };
      }
      return user;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers)); // gemmer den opdaterede liste i local storage
    navigate(`/users/${id}`); // navigerer tilbage til brugerens detail side
  }

 function handleCancel() {
   navigate(-1);
 }

  return (
    <section className="page">
      <div className="container">
        <h1>Update User</h1>
        <form onSubmit={updateUser}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            name="name"
            placeholder="Jens Jensen"
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="titel">Titel</label>
          <input
            type="text"
            id="titel"
            value={titel}
            name="titel"
            placeholder="Lektor"
            onChange={(e) => setTitel(e.target.value)}
          />
          <label htmlFor="mail">Mail</label>
          <input
            type="mail"
            id="mail"
            value={mail}
            name="mail"
            placeholder="jens.jensen@hotmail.dk"
            onChange={(e) => setMail(e.target.value)}
          />
          <label htmlFor="image">Image URL</label>
          <input
            type="url"
            id="image"
            value={image}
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
            <button
              type="button"
              className="btn-cancel"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button>Create</button>
          </div>
        </form>
      </div>
    </section>
  );
}
