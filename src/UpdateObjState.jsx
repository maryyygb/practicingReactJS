import React, {useState} from 'react';
import style from './styles/Style.module.css'

function UpdateObjState() {

    const [studentInfo, setStudentInfo] = useState({name: "Jane Doe",
                                                    gradeLevel: 1,
                                                    section: "IT101P",
                                                    program: "Information Technology",
                                                    age: 0 });

    function settingName(e) {
        setStudentInfo(s => ({...s, name: e.target.value}));
    }

    function settingGradeLevel(e) {
        setStudentInfo(s => ({...s, gradeLevel: e.target.value}));
    }

    function settingSection(e) {
        setStudentInfo(s => ({...s, section: e.target.value}));
    }

    function settingProgram(e) {
        setStudentInfo(s => ({...s, program: e.target.value}));
    }

    function settingAge(e) {
        setStudentInfo(s => ({...s, age: e.target.value}));
    }

    return(
        <div className={style.container}>
            <p>Name: {studentInfo.name}</p>
            <p>Grade Level: {studentInfo.gradeLevel}</p>
            <p>Section: {studentInfo.section}</p>
            <p>Program: {studentInfo.program}</p>
            <p>Age: {studentInfo.age}</p>

            <label>Type your name: </label>
            <input type="text" value={studentInfo.name} onChange={settingName}/>
            <label>Type your Grade Level</label>
            <input type="number" value={studentInfo.gradeLevel} onChange={settingGradeLevel}/>
            <label>What is your Section:</label>
            <input type="text" value={studentInfo.section} onChange={settingSection}/>
            <label>What is your Program: </label>
            <input type="text" value={studentInfo.program} onChange={settingProgram}/>
            <label>How old are you?</label>
            <input type="number" value={studentInfo.age} onChange={settingAge}/>
        </div>
    )
}

export default UpdateObjState;