
import { useState } from "react";

function StudentForm({ selectedStudent, onSubmit, onCancel }) {

    const [name, setName] = useState(selectedStudent ? selectedStudent.name : "");
    const [section, setSection] = useState(selectedStudent ? selectedStudent.section : "");
    const [marks, setMarks] = useState(selectedStudent ? selectedStudent.marks : "");
    const [grade, setGrade] = useState(selectedStudent ? selectedStudent.grade : "");

    function handleSubmit(event) {
        event.preventDefault();

        const student = {
            name: name,
            section: section,
            marks: Number(marks),
            grade: grade
        };

        onSubmit(student);
    }

    return (
        <div>
            <h2>{selectedStudent ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Section: </label>
                    <input
                        type="text"
                        value={section}
                        onChange={(event) => setSection(event.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Marks: </label>
                    <input
                        type="number"
                        value={marks}
                        onChange={(event) => setMarks(event.target.value)}
                        min="0"
                        max="100"
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Grade: </label>
                    <input
                        type="text"
                        value={grade}
                        onChange={(event) => setGrade(event.target.value)}
                        required
                    />
                </div>

                <br />

                <button type="submit">
                    {selectedStudent ? "Update Student" : "Add Student"}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default StudentForm;
