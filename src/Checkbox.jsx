import React, { useState } from "react";

const Checkbox = () => {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const target = e.target;
    const value = e.target.type === "checkbox" ? target.checked : target.value;
    const name = e.target.name;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (e) => {
    let fillings = "";
    if (inputs.tomato) fillings += "Tomato";
    if (inputs.onion) {
      if (inputs.tomato) fillings += " and ";
      fillings += "Onion";
    }
    if (fillings === "") fillings += "No Fillings";
    alert(`${inputs.name}  wants a burger with  ${fillings} `);
    e.preventDefault();
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>My Name is: </label>
        <input className="myInput" type="text" name="name" id="name" />
        <br />
        <p>I want to Burger With:</p>
        <label>
          <input
            type="checkbox"
            name="tomato"
            id="tomato"
            checked={inputs.checked}
            onChange={handleChange}
          />
          1.Tomato
        </label>

        <br />
        <label>
          <input
            type="checkbox"
            name="onion"
            id="onion"
            checked={inputs.checked}
            onChange={handleChange}
          />
          2.Onion
        </label>

        <br />
        <input className="myBtn" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default Checkbox;
