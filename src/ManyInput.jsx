import React, { useState } from "react";

const ManyInput = () => {
  // সব Input-এর Value রাখার জন্য একটি State Object
  const [inputs, setInputs] = useState({});

  // Input Field-এর Value পরিবর্তন হলে এই Function চলবে
  const handleChange = (e) => {
    // Input-এর name Attribute সংগ্রহ
    const name = e.target.name;

    // Input-এর বর্তমান Value সংগ্রহ
    const value = e.target.value;

    // আগের State রেখে নতুন Value Update করা
    setInputs((values) => ({
      ...values,
      [name]: value,
    }));
  };

  // Form Submit Handler
  const handleSubmit = (e) => {
    // Browser-এর Default Form Submission বন্ধ করা
    e.preventDefault();

    // Input-এর Value Alert Message-এ দেখানো
    alert(
      `First Name: ${inputs.firstName}
Last Name: ${inputs.lastName}
Full Name : ${inputs.firstName} ${inputs.lastName}
Email: ${inputs.email}`,
    );
  };

  return (
    <div className="card">
      {/* Form শুরু */}
      <form onSubmit={handleSubmit}>
        {/* First Name Input */}
        <label>First Name: </label>
        <input
          className="myInput"
          type="text"
          name="firstName"
          id="firstName"
          value={inputs.firstName || ""}
          onChange={handleChange}
        />

        <br />

        {/* Last Name Input */}
        <label>Last Name: </label>
        <input
          className="myInput"
          type="text"
          name="lastName"
          id="lastName"
          value={inputs.lastName || ""}
          onChange={handleChange}
        />

        <br />

        {/* Email Input */}
        <label>Email: </label>
        <input
          className="myInput"
          type="email"
          name="email"
          id="email"
          value={inputs.email || ""}
          onChange={handleChange}
        />

        <br />

        {/* Input-এর Output দেখানো */}
        <h2>Outputs:</h2>

        <p>First Name: {inputs.firstName}</p>
        <p>Last Name: {inputs.lastName}</p>
        <p>
          Full Name : {inputs.firstName} {inputs.lastName}
        </p>
        <p>Email Address: {inputs.email}</p>

        {/* Form Submit Button */}
        <input className="myBtn" type="submit" value="Submit" />
      </form>
      {/* Form শেষ */}
    </div>
  );
};

export default ManyInput;
