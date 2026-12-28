const departments = [
    {
        name: "Development",
        employees: ["André", "Lucas", "Pedro"]
    },
    {
        name: "Marketing",
        employees: ["Amanda", "Julia"]
    },
    {
        name: "Finance",
        employees: ["Carlos", "Rafael", "Bruno", "Maria"]
    },
    {
        name: "Support",
        employees: []
    }
]

const analyzeCompany = departament => {
    const totalDepartament = departament.length

    const countEmployees = departament.reduce(
        (acc, employee) => acc + employee.employees.length,
        0
    )

    return {totalDepartament, countEmployees}
}

console.log(analyzeCompany(departments))