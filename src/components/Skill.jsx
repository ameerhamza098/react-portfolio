function Skill(props) {
    return (
        <div className="skill">

            <div className="skill-info">
                <span>{props.name}</span>
                <span>{props.level}</span>
            </div>

            <div className="skill-bar">
                <div
                    className="skill-progress"
                    style={{ width: props.level }}
                ></div>
            </div>

        </div>
    );
}

export default Skill;