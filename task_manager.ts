import fs from "fs";

type TaskType = {
  id: number;
  description: string;
  completed?: boolean;
};

const jsonFilePath = "./tasks.json";

class Task {
  id: number;
  description: string;
  completed: boolean;

  constructor({ id, description, completed = false }: TaskType) {
    this.id = id;
    this.description = description;
    this.completed = completed;
  }

  public getStr(): string {
    let result = `${this.completed ? "✔️ " : "✖️ "} #${this.id}: ${this.description}`;

    return result;
  }
}

export class TaskManager {
  tasks = [] as Task[];

  constructor() {
    this.tasks = this.loadTasks();
  }

  public addTask(description: string) {
    const lastId = this.tasks[this.tasks.length - 1]?.id;
    let nextId = lastId ? lastId + 1 : 1;
    const task = new Task({
      id: nextId,
      description: description,
    });

    this.tasks.push(task);
    this.saveTask(task);
    console.log(`Tarea añadida: ${description}`);
  }

  public listTask() {
    let tasks: TaskType[] = [];
    if (fs.existsSync(jsonFilePath)) {
      const data = fs.readFileSync(jsonFilePath, "utf8");
      tasks = JSON.parse(data);
      tasks.map((task) => {
        const taskClass = new Task(task);
        console.log(taskClass.getStr());
      });
    } else {
      console.log("No hay tareas pendientes");
    }
  }

  public completeTask(id: number) {
    let tasks: TaskType[] = [];

    if (fs.existsSync(jsonFilePath)) {
      const data = fs.readFileSync(jsonFilePath, "utf8");
      tasks = JSON.parse(data);

      for (const task of tasks) {
        if (task.id === id) {
          task.completed = true;
          const jsonTask = JSON.stringify(tasks, null, 4);
          fs.writeFile(jsonFilePath, jsonTask, (err) => {
            if (err) console.log(err);
          });
          console.log(`Tarea completada: #${id}`);
          return;
        }
      }
    }
    console.log(`Tarea con id #${id} no encontrada`);
  }

  public deleteTask(id: number) {
    let tasks: TaskType[] = [];

    let index = 0;
    if (fs.existsSync(jsonFilePath)) {
      const data = fs.readFileSync(jsonFilePath, "utf8");
      tasks = JSON.parse(data);

      for (const task of tasks) {
        if (task.id === id) {
          tasks.splice(index, 1);
          const jsonTask = JSON.stringify(tasks, null, 4);
          fs.writeFile(jsonFilePath, jsonTask, (err) => {
            if (err) console.log(err);
          });
          console.log(`Tarea eliminada: #${id}`);
          return;
        }
        index++;
      }
    }
    console.log(`Tarea con id #${id} no encontrada`);
  }

  public saveTask(task: Task) {
    let tasks: TaskType[] = [];
    if (fs.existsSync(jsonFilePath)) {
      const data = fs.readFileSync(jsonFilePath, "utf8");
      tasks = JSON.parse(data);
      tasks.push(task);
    } else {
      tasks.push(task);
    }

    const jsonTask = JSON.stringify(tasks, null, 4);
    fs.writeFile(jsonFilePath, jsonTask, (err) => {
      if (err) console.log(err);
    });

    console.log("saved");
  }

  public loadTasks(): Task[] {
    let tasks: Task[] = [];
    if (fs.existsSync(jsonFilePath)) {
      const data = fs.readFileSync(jsonFilePath, "utf8");
      const parsed = JSON.parse(data);
      tasks = parsed.map((task: TaskType) => new Task(task));
    }
    console.log("loaded");
    return tasks;
  }
}
