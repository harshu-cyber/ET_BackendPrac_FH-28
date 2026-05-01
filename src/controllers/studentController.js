let students = [
    { id: 1, name: "Aman", course: "MERN", age: 21 },
    { id: 2, name: "Riya", course: "Data Science", age: 22 },
    { id: 3, name: "Karan", course: "DevOps", age: 23 },
    { id: 4, name: "Sneha", course: "UI/UX", age: 20 }
];

const allStudents = (req, res) => {
    res.status(200).json(students);
} 

const getStudent = (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    
    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }
    
    res.status(200).json(student);
}

const createStudent = (req, res) => {
    const { name, course, age } = req.body;
    
  
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    
    const newStudent = {
        id: newId,
        name,
        course,
        age
    };
    
    students.push(newStudent);
    res.status(201).json(newStudent);
}

const updateStudent = (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);
    
    if (studentIndex === -1) {
        return res.status(404).json({ error: "Student not found" });
    }
    
    const { name, course, age } = req.body;
    
    students[studentIndex] = {
        ...students[studentIndex],
        name,
        course,
        age
    };
    
    res.status(200).json(students[studentIndex]);
}

const deleteStudent = (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);
    
    if (studentIndex === -1) {
        return res.status(404).json({ error: "Student not found" });
    }
    
    students.splice(studentIndex, 1);
    res.status(200).json({ message: "Student deleted successfully" });
}

module.exports = { allStudents, getStudent, createStudent, updateStudent, delete: deleteStudent };
