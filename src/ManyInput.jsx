import React, { useState } from "react";

const ManyInput = () => {
  const [inputs, setInputs] = useState({});

  const handleChage = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `First Name: ${inputs.firstName} \n Last Name : ${inputs.lastName} \n Email : ${inputs.email}`,
    );
  };
  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <label>First Name: </label>
        <input
          className="myInput"
          type="text"
          name="firstName"
          id="firstName"
          value={inputs.firstName}
          onChange={handleChage}
        />
        <br />
        <label>Last Name: </label>
        <input
          className="myInput"
          type="text"
          name="lastName"
          id="lastName"
          value={inputs.lastName}
          onChange={handleChage}
        />
        <br />
        <label>Email: </label>
        <input
          className="myInput"
          type="email"
          name="email"
          id="email"
          value={inputs.email}
          onChange={handleChage}
        />
        <br />
        <h2>Outputs:</h2>
        <p>First Name : {inputs.firstName}</p>
        <p>Last Name: {inputs.lastName}</p>
        <p>Email Address: {inputs.email}</p>
        <input className="myBtn" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default ManyInput;
