import MadeGoal from "./MadeGoal"
import MissedGoal from "./MissedGoal";

export default function Goal(props) {
    const isGoal = props.isGoal;
    // if (isGoal) {
    //     return <MadeGoal></MadeGoal>
    // } else {
    //     return <MissedGoal></MissedGoal>
    // }
    return (
        <div className="card">
            {isGoal ? <MadeGoal></MadeGoal> : <MissedGoal></MissedGoal>}
        </div>
    )
}