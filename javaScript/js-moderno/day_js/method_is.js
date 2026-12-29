import dayjs from "dayjs";

// const date1 = dayjs("2027-01-15T09:00:00")
// const date2 = dayjs("2027-01-15T09:00:00")

// console.log(date1.isBefore(date2))
// console.log(date1.isAfter(date2))
// console.log(date1.isSame(date2, "day"))

// =============================================================
//                         Aplicação
// =============================================================

// const now = dayjs()
// const appointment = dayjs("2027-01-15T14:30:00")

// if(appointment.isBefore(now)) {
//     console.log("Horário indisponível")
// } else {
//     console.log("Horário disponível")
// }


// =============================================================
//                     DESAFIO PRÁTICO
// =============================================================


const now = dayjs("2027-01-15T14:00:00")

const appointment1 = dayjs("2027-01-15T10:00:00")
const appointment2 = dayjs("2027-01-15T16:00:00")
const appointment3 = dayjs("2027-01-15T14:00:00")
const appointment4 = dayjs("2027-01-16T09:00:00")

console.log(appointment1.isBefore(now))
console.log(appointment2.isAfter(now))
console.log(appointment3.isSame(now))
console.log(appointment1.isSame(now, "day"))
console.log(appointment4.isSame(now, "day"))
console.log(appointment4.isSame(now, "month"))

const validateAppointment = (appointment, now) => {
    if(appointment.isBefore(now) || appointment.isSame(now)) {
        return "Horário indisponível"
    } else {
        return "Horário disponível"
    }
}

console.log(validateAppointment(appointment1, now))
console.log(validateAppointment(appointment2, now))
console.log(validateAppointment(appointment3, now))
console.log(validateAppointment(appointment4, now))