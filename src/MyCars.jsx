export default function MyCars() {
    const cars = ["Ford", "BMW", "Audi"];
    // const cars = [
    //     { id: 1001, brand: "Ford" },
    //     { id: 1002, brand: "Hero" },
    //     { id: 1003, brand: "Audi" },
    // ]
    return (
        <div className="card">
            <h2>My Car List is : {cars.length}</h2>
            <ol>
                {cars.map((car, index) => <li key={index}>I am a {car}</li>)}
                {/* {cars.map((car) => <li key={car.id}>I am a {car.brand}</li>)} */}
            </ol>
        </div>
    );
}