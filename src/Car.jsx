export default function Car(props) {
  function kwtohp(kw) {
    return kw * 2.36;
  }

  function myFunc() {
    alert("Hello World!");
  }

  const x = "myClass";

  const myObj = {
    name: "Hondai",
    brand: "BMW",
    color: "Red",
    price: 1500000,
  };

  const myStyle = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
    padding: "10px",
    borderRadius: "10px",
  };
  //   const hp = 218 * 1.36;
  return (
    <div className="card">
      {props.brand && <h1>My car is {props.brand}!</h1>}
      {/* <h2>My Car</h2>
      <p>
        My Car is {myObj.color} Brand {myObj.brand} and Price is {myObj.price}
      </p>
      <p className={x}>Hello World!</p>
      <button onClick={myFunc}>Click Me</button>
      <button onClick={myFunc} disabled>
        Click Me
      </button>
      <button onClick={myFunc} disabled={true}>
        Click Me
      </button>
      <button onClick={myFunc} disabled={false}>
        Click Me
      </button>
      <h1 style={myStyle}>My Car</h1> */}
    </div>
  );
}
