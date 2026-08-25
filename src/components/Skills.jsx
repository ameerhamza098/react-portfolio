import Skill from "./Skill";
import "./Skills.css";

function Skills() {
    return (
        <section className="skills" id="skills">

            <h2>My Skills</h2>

            <Skill name="HTML" level="90%" />
            <Skill name="CSS" level="85%" />
            <Skill name="JavaScript" level="75%" />
            <Skill name="React" level="70%" />

        </section>
    );
}

export default Skills;