import Car from "./Car";

export default function Fruit() {
  const x = 15;
  //   let y = "Apple";
  //   if (x < 10) {
  //     y = "Banana";
  //   }
  return (
    <div className="card">
      <h1>{x < 10 ? "Banana" : "Apple"}</h1>
      <Car />
      <Car />
    </div>
  );
}
