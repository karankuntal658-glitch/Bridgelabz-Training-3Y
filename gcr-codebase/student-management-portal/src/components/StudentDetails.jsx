
function StudentDetails({ student, onBack }) {
    return (
        <div>
            <h2>Student Result Details</h2>

            {student ? (
                <div>
                    <p><strong>Student ID:</strong> {student.id}</p>

                    <p><strong>Name:</strong> {student.name}</p>

                    <p><strong>Section:</strong> {student.section}</p>

                    <p><strong>Marks:</strong> {student.marks}</p>

                    <p><strong>Grade:</strong> {student.grade}</p>
                </div>
            ) : (
                <p>No student selected.</p>
            )}

            <button onClick={onBack}>Back to Student List</button>
        </div>
    );
}

export default StudentDetails;
