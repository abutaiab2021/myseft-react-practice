import Select from "./Select";
import { useState } from "react";

export default function MyForm() {
  const [name, setName] = useState("Jhon");
  const [myText, setmyText] = useState(`Village: \n P.O: \n Thana: \n Drist:`);
  function handleChange(e) {
    setName(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }
  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>Enter Your Name</label>
      <br />
      <input
        className="myInput"
        type="text"
        name="name"
        value={name}
        onChange={handleChange}
        id="name"
      />
      <p>Current Value : {name}</p>
      <br />

      <label>Write Here:</label>
      <br />
      <textarea
        className="myInput"
        rows={5}
        cols={25}
        name="address"
        id="address"
        value={myText}
        onChange={(e) => setmyText(e.target.value)}
      >
        {" "}
      </textarea>
      <p>After Write My Address : {myText}</p>
      <Select></Select>
      <input type="submit" value="Submit" className="myBtn" />
    </form>
  );
}
