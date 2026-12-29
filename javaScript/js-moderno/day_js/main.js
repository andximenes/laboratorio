import dayjs from "dayjs"

// const today = dayjs()
// console.log(today)

// const date = dayjs("2026-12-25")
// console.log(date.format("DD/MM/YYYY"))


// ======================================================================
    
// ======================================================================

// const appointment = dayjs("2026-12-29T14:30:00")

// console.log(appointment.format("DD/MM/YYYY"))
// console.log(appointment.format("HH:mm"))


// ======================================================================
    
// ======================================================================

// const date = dayjs("2027-01-15")

// const newDate = date.add(5, "day")
// console.log(newDate.format("DD/MM/YYYY"))

// const newDate2 = date.subtract(5, "day")
// console.log(newDate2.format("DD/MM/YYYY"))


// ======================================================================
    
// ======================================================================

// const date = dayjs("2027-01-15T14:30:00")

// console.log(date.get("year"))   // 2027
// console.log(date.get("month"))  // 0
// console.log(date.get("date"))   // 15
// console.log(date.get("hour"))   // 14
// console.log(date.get("minute")) // 30


// ======================================================================
    
// ======================================================================

// const date = dayjs("2027-01-15T14:30:00")

// const newDate = date.set("hour", 18)

// console.log(newDate.format("HH:mm"))


// ======================================================================
    
// ======================================================================

// const date = dayjs("2027-01-15T14:30:00")

// const result = date
//     .add(2, "day")
//     .set("hour", 10)
//     .set("minute", 0)
//     .format("DD/MM/YYYY HH:mm")

// console.log(result)


// ======================================================================
//                          DESAFIO PRÁTICO
// ======================================================================


const appointment = dayjs("2027-01-15T14:30:00")

//SOMA 
const addNewDay = appointment.add(3, "day")
console.log(addNewDay.format("DD/MM/YYYY HH:mm"))

//SUBTRAI
const subtractDay = appointment.subtract(2, "day")
console.log(subtractDay.format("DD/MM/YYYY HH:mm"))

//ADD MINUTOS
const addMinutes = appointment.add(45, "minute")
console.log(addMinutes.format("DD/MM/YYYY HH:mm"))

//SUBTRAIR HOUR
const subtractHour = appointment.subtract(1, "hour" )
console.log(subtractHour.format("DD/MM/YYYY HH:mm"))

//YEAR
const getYear = appointment.get("year")
console.log(getYear)

//HOUR
const getHour = appointment.get("hour")
console.log(getHour)

//SET HOUR
const newHour = appointment.set("hour", 18)
console.log(newHour.format("DD/MM/YYYY HH:mm"))

//ADD DAY AND SET HOUR TO 09:00
const newDayHour = appointment
    .add(1, "day")
    .set("hour", 9)
    .set("minute", 0)
    .format("DD/MM/YYYY HH:mm")


console.log(newDayHour)

//ORIGINAL CONTENT
console.log(appointment.format("DD/MM/YYYY HH:mm"))