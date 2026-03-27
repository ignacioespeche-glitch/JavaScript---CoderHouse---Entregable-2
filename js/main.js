function Usuario(nombre, dias) {
  this.nombre = nombre
  this.dias = dias
}

let rutinas = [
  {
    dias: 3,
    plan: [
      "Día 1: Full Body (Pecho + Espalda + Piernas)",
      "Día 2: Descanso o Cardio",
      "Día 3: Full Body (Hombros + Brazos)"
    ]
  },
  {
    dias: 4,
    plan: [
      "Día 1: Upper (Pecho + Espalda + Hombros)",
      "Día 2: Lower (Piernas cuadriceps)",
      "Día 3: Upper (Espalda + Pecho + Brazos)",
      "Día 4: Lower (Piernas femorales)"
    ]
  },
  {
    dias: 5,
    plan: [
      "Día 1: Push (Pecho + Hombros + Tríceps)",
      "Día 2: Pull (Espalda + Bíceps)",
      "Día 3: Piernas + hombros",
      "Día 4: Upper (Tren superior)",
      "Día 5: Piernas femorales + hombros"
    ]
  },
  {
    dias: 6,
    plan: [
      "Día 1: Piernas cuadriceps + hombros",
      "Día 2: Pecho + Espalda",
      "Día 3: Brazos + Hombros",
      "Día 4: Piernas femorales",
      "Día 5: Espalda + Bíceps",
      "Día 6: Pecho + Hombros + Tríceps"
    ]
  }
]

function buscarRutina(dias) {
  return rutinas.find(rutina => rutina.dias === dias)
}

function mostrarRutinaEnHTML(rutina, usuario) {
  let contenedor = document.getElementById("resultado")

  contenedor.innerHTML = "<h2>Rutina de " + usuario.nombre + "</h2>"

  for (let i = 0; i < rutina.plan.length; i++) {
    contenedor.innerHTML += "<p>" + rutina.plan[i] + "</p>"
  }
}

let nombre = prompt("Ingresá tu nombre")
let dias = Number(prompt("¿Cuántos días entrenás por semana?"))

let usuario = new Usuario(nombre, dias)

let rutinaEncontrada = buscarRutina(usuario.dias)

if (rutinaEncontrada) {
  mostrarRutinaEnHTML(rutinaEncontrada, usuario)
} else {
  alert("No hay rutina para esa cantidad de días")
}