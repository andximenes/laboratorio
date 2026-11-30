const tasks = [
  { id: 1, title: "Estudar JavaScript", completed: false },
  { id: 2, title: "Praticar Fetch", completed: true },
  { id: 3, title: "Estudar React", completed: false }
];

const fetchTasks = new Promise((resolve, reject) => {
  const success = true;

  setTimeout(() => {
    if (success) {
      const copiedTasks = tasks.map(function (task) {
        return {
          id: task.id,
          title: task.title,
          completed: task.completed
        };
      });

      resolve(copiedTasks);
    } else {
      reject(new Error("Erro ao carregar as tarefas"));
    }
  }, 2000);
});

async function showPendingTasks() {
    try {
        const loadedTasks = await fetchTasks;

        const pendingTitles = loadedTasks
            .filter((task) => {
            return task.completed === false;
            })
            .map((task) => {
            return task.title.toUpperCase();
            });

        console.log(pendingTitles);

    } catch (error) {
        console.log(error.message)

    } finally {
        console.log("Operação finalizada");
    }
}

showPendingTasks();
