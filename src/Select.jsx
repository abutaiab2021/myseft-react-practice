import React, { useState } from "react";

const Select = () => {
  const [myFruits, setmyFruits] = useState("Select");

  const handleChange = (e) => {
    setmyFruits(e.target.value);
  };
  return (
    <form>
      <select value={myFruits} onChange={handleChange}>
        <option value="Select">Please Select Item</option>
        <option value="Banana">Banana</option>
        <option value="Apple">Apple</option>
        <option value="Orange">Orange</option>
      </select>
    </form>
  );
};

export default Select;
