import dayjs from "dayjs"

const start = dayjs("2027-01-15T09:00:00")
const end = dayjs("2027-01-15T12:30:00")
const nextDay = dayjs("2027-01-16T09:00:00")

console.log(end.diff(start, "hour"))
console.log(end.diff(start, "hour", true))
console.log(end.diff(start, "minute"))
console.log(end.diff(start, "second"))
console.log(nextDay.diff(start, "day"))
console.log(nextDay.diff(start, "hour"))
console.log(start.diff(end, "minute"))
console.log(start.diff(start))

// ========================================================================
//                          DESAFIO
// ========================================================================

const now = dayjs("2027-01-15T14:00:00")

const appointment1 = dayjs("2027-01-15T16:30:00")
const appointment2 = dayjs("2027-01-15T13:00:00")
const appointment3 = dayjs("2027-01-15T14:00:00")

const getRemainingTime = (appointment, now) => {
    if (appointment.isBefore(now)) {
        return "Agendamento expirado"
    } else if (appointment.isSame(now)) {
        return "Horário do agendamento"
    } else {
        const remainingTime = appointment.diff(now, "minute")
        return `Faltam ${remainingTime} minutos`
    }
}

console.log(getRemainingTime(appointment1, now))
console.log(getRemainingTime(appointment2, now))
console.log(getRemainingTime(appointment3, now))