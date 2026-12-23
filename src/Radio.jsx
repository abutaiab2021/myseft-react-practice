import React, { useState } from 'react';

const Radio = () => {
    const [selectItem, setSelectItem] = useState('apple');

    const handleChange = (e) => {
        setSelectItem(e.target.value);
    }

    const handleSubmit = (e) => {
        alert(`Your Favorite Fruite is: ${selectItem}`)
        e.prevantDefault()
    }
    return (
        <div className='card'>
            <form onSubmit={handleSubmit}>
                <h2>Select Your Favorite Fruites:</h2>
                <label >
                    <input
                        type="radio"
                        name="apple"
                        id="apple"
                        value="Apple"
                        checked={selectItem === "Apple"}
                        onChange={handleChange} />
                    Apple
                </label>
                <br />
                <label >
                    <input
                        type="radio"
                        name="banana"
                        id="banana"
                        value="Banana"
                        checked={selectItem === "Banana"}
                        onChange={handleChange} />
                    Banana
                </label>
                <br />
                <label >
                    <input
                        type="radio"
                        name="mango"
                        id="mango"
                        value="Mango"
                        checked={selectItem === "Mango"}
                        onChange={handleChange} />
                    Mango
                </label>
                <br />
                <input className='myBtn' type="submit" value="Submit" />
                <p>Result is:</p>
                <p>Your Favorite fruite is : {selectItem}</p>
            </form>
        </div>
    );
};

export default Radio;