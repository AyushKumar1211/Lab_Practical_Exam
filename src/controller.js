let students = require("./students");
exports.addStudent = (req, res) => {
    const { id, name, marks } = req.body;
    if (!name || marks < 0) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }
    students.push({ id, name, marks });

    res.status(201).json({
        message: "Student added"
    });
};
exports.getStudents = (req, res) => {
    res.status(200).json(students);
};
exports.updateStudent = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, marks } = req.body;
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }
    if (!name || marks < 0) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }
    student.name = name;
    student.marks = marks;

    res.status(200).json({
        message: "Student updated"
    });
};
exports.deleteStudent = (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }
    students.splice(index, 1);
    res.status(200).json({
        message: "Student deleted"
    });
};