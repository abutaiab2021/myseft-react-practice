export default function Football() {
    const shoot = (a, b) => {
        alert(b.type);
    }
    const shoot2 = (a) => {
        alert(a);
    }
    return (
        <div>
            <button className="card" onClick={() => { shoot2("Goal!") }}>Take the Shot!</button>
            <button className="card" onClick={() => { shoot("Goal", event) }}>Goal!</button>
        </div>
    );
}