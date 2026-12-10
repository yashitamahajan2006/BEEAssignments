
function StudentCard(props) {
    return (
        <div className="student-card">
            <h3>{props.name}</h3>
            <p>Age: {props.age}</p>
            <p>Course: {props.course}</p>
        </div>
    );
}

export default StudentCard;
