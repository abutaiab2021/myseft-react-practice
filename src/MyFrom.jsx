import { useState } from "react"

export default function MyForm() {
    const [name, setName] = useState("Jhon")
    function handleChange(e) {
        setName(e.target.value)
    }
    return (
        <form className="card">
            <label >Enter Your Name</label><br />
            <input className="myInput" type="text" name="name" value={name} onChange={handleChange} id="name" />
            <p>Current Value : {name}</p>
        </form>
    )
}