import React, { useState } from "react";

const Checkbox = () => {
  // সব Input Field-এর Value সংরক্ষণের জন্য State তৈরি
  const [inputs, setInputs] = useState({
    name: "Md.Abu Taib",
    tomato: true,
    onion: false,
  });

  // Input পরিবর্তন হলে এই Function কাজ করবে
  const handleChange = (e) => {
    // বর্তমানে কোন Input পরিবর্তন হচ্ছে সেটি সংগ্রহ
    const target = e.target;

    // Checkbox হলে checked (true/false) Value নিবে
    // অন্য Input হলে value সংগ্রহ করবে
    const value = target.type === "checkbox" ? target.checked : target.value;

    // Input-এর name Attribute সংগ্রহ
    const name = target.name;

    // আগের State রেখে নতুন Value Update করা
    setInputs((values) => ({
      ...values,
      [name]: value,
    }));
  };

  // Form Submit হলে এই Function কাজ করবে
  const handleSubmit = (e) => {
    // Browser-এর Default Form Submission বন্ধ করা
    e.preventDefault();

    // Burger-এর Fillings রাখার জন্য Empty String
    let fillings = "";

    // Tomato Select করা থাকলে Tomato যোগ হবে
    if (inputs.tomato) {
      fillings += "Tomato";
    }

    // Onion Select করা থাকলে Onion যোগ হবে
    if (inputs.onion) {
      // Tomato আগে Select করা থাকলে and যোগ হবে
      if (inputs.tomato) {
        fillings += " and ";
      }

      fillings += "Onion";
    }

    // কোনো Filling Select না করলে এই Message দেখাবে
    if (fillings === "") {
      fillings += "No Fillings";
    }

    // Final Result Alert Message-এ দেখানো
    alert(`${inputs.name} wants a burger with ${fillings}`);
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        {/* User-এর নাম নেওয়ার Input Field */}
        <label>My Name is: </label>

        <input
          className="myInput"
          type="text"
          name="name"
          id="name"
          value={inputs.name || ""}
          onChange={handleChange}
        />

        <br />

        {/* Burger-এর Filling নির্বাচন করার অংশ */}
        <p>I want a Burger With:</p>

        {/* Tomato Checkbox */}
        <label>
          <input
            type="checkbox"
            name="tomato"
            id="tomato"
            checked={inputs.tomato || false}
            onChange={handleChange}
          />
          1. Tomato
        </label>

        <br />

        {/* Onion Checkbox */}
        <label>
          <input
            type="checkbox"
            name="onion"
            id="onion"
            checked={inputs.onion || false}
            onChange={handleChange}
          />
          2. Onion
        </label>

        <br />

        {/* Form Submit Button */}
        <input className="myBtn" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default Checkbox;
