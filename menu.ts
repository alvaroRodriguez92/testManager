import readline from "node:readline";
import { TaskManager } from "./task_manager.ts";

export default function menu() {
  console.log("MENU INICIADO");
  const manager = new TaskManager();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  function showMenu() {
    console.log("\n--- Gestor de tareas inteligente ---");
    console.log("1. Añadir tarea");
    console.log("2. Listar tareas");
    console.log("3. Completar tarea");
    console.log("4. Eliminar tarea");
    console.log("5. Salir");

    rl.question("Elige una opción: ", (option) => {
      const numberOption = Number(option);
      if (Number.isNaN(numberOption)) {
        console.log(
          "El dato introducido no es un número, por favor introduzca una de las 5 opciones.",
        );
        showMenu();
      } else {
        if (numberOption === 1) {
          rl.question("Describe la tarea: ", (taskDescription) => {
            manager.addTask(taskDescription);
            showMenu();
          });
        } else if (numberOption === 2) {
          manager.listTask();
          showMenu();
        } else if (numberOption === 3) {
          rl.question("ID de la tarea a COMPLETAR: ", (id) => {
            const numberId = Number(id);

            if (Number.isNaN(numberId)) {
              console.log(
                "El dato introducido no es un número, por favor introduzca un ID válido.",
              );
              showMenu();
            } else {
              manager.completeTask(numberId);
              showMenu();
            }
          });
        } else if (numberOption === 4) {
          rl.question("ID de la tarea a ELIMINAR: ", (id) => {
            const numberId = Number(id);

            if (Number.isNaN(numberId)) {
              console.log(
                "El dato introducido no es un número, por favor introduzca un ID válido.",
              );
              showMenu();
            } else {
              manager.deleteTask(numberId);
              showMenu();
            }
          });
        } else if (numberOption === 5) {
          console.log("Saliendo...");
          rl.close();
        } else {
          console.log("Opción no válida");
          showMenu();
        }
      }
    });
  }

  showMenu();
}
