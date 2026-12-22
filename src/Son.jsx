export default function Son(props) {
    return (
        <div style={{ border: "2px solid yellow", padding: "10px", borderRadius: "10px", marginBottom: "5px" }}>
            <h2>Son</h2>
            <div>{props.children}</div>
        </div>
    )
}