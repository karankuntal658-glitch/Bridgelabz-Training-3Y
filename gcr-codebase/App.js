
import { useState } from "react";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

function App() {

    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [mode, setMode] = useState("list");

    async function loadStudents() {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            alert("Unable to load students.");
        }
    }

    function handleAdd() {
        setSelectedStudent(null);
        setMode("add");
    }

    function handleEdit(student) {
        setSelectedStudent(student);
        setMode("edit");
    }

    async function handleSubmit(student) {
        try {
            if (mode === "add") {
                await addStudent(student);
                alert("Student added successfully!");
            } else {
                await updateStudent(selectedStudent.id, student);
                alert("Student updated successfully!");
            }

            setSelectedStudent(null);
            setMode("list");

        } catch (error) {
            alert("Something went wrong.");
        }
    }

    async function handleDelete(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (confirmDelete) {
            try {
                await deleteStudent(id);
                alert("Student deleted successfully!");
            } catch (error) {
                alert("Unable to delete student.");
            }
        }
    }

    function handleView(student) {
        setSelectedStudent(student);
        setMode("details");
    }

    function handleCancel() {
        setSelectedStudent(null);
        setMode("list");
    }

    function handleBack() {
        setSelectedStudent(null);
        setMode("list");
    }

    return (
        <div>
            {mode === "list" && (
                <StudentList
                    students={students}
                    onLoad={loadStudents}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={handleView}
                />
            )}

            {(mode === "add" || mode === "edit") && (
                <StudentForm
                    selectedStudent={selectedStudent}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            )}

            {mode === "details" && (
                <StudentDetails
                    student={selectedStudent}
                    onBack={handleBack}
                />
            )}
        </div>
    );
}

export default App;
