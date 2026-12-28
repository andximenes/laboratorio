const classrooms = [
    {
        id: 1,
        students: ["Pedro", "Lucas", "Maria"]
    },
    {
        id: 2,
        students: ["Carlos", "Amanda"]
    },
    {
        id: 3,
        students: ["Rafael", "Bruno", "Camila", "Julia"]
    },
    {
        id: 4,
        students: []
    }
]


const countStudents = classrooms => classrooms.reduce(
    (total, classroom) => total + classroom.students.length,
    0
)

console.log(countStudents(classrooms))