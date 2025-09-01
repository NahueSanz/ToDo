// store/tasks.ts
import { create } from "zustand";
import { supabase } from "@/lib/supabaseClient";
import { Task, Column, TaskStatus } from "@/types";

type TasksState = {
  tasks: Record<string, Task>;
  columns: Record<TaskStatus, Column>;
  fetchTasks: (userId: string) => Promise<void>;
  addTask: (
    title: string,
    description: string,
    columnId: TaskStatus,
    userId: string
  ) => Promise<void>;
  updateTask: (id: string, title: string, description: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  finishTask: (id: string) => Promise<void>;
  moveTask: (
    taskId: string,
    fromColumn: TaskStatus,
    toColumn: TaskStatus,
    toIndex: number
  ) => void;
};

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: {},
  columns: {
    todo: { id: "todo", title: "To Do", taskIds: [] },
    inProgress: { id: "inProgress", title: "In Progress", taskIds: [] },
    done: { id: "done", title: "Done", taskIds: [] },
  },

  fetchTasks: async (userId: string) => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching tasks:", error);
      return;
    }

    const taskMap: Record<string, Task> = {};
    const newColumns: Record<TaskStatus, Column> = {
      todo: { id: "todo", title: "To Do", taskIds: [] },
      inProgress: { id: "inProgress", title: "In Progress", taskIds: [] },
      done: { id: "done", title: "Done", taskIds: [] },
    };

    data.forEach((task: Task) => {
      taskMap[task.id] = task;
      newColumns[task.status]?.taskIds.push(task.id);
    });

    set({ tasks: taskMap, columns: newColumns });
  },
  updateTask: async (id, title, description) => {
    await supabase.from("tasks").update({ title, description }).eq("id", id);
    set((state) => ({
      tasks: {
        ...state.tasks,
        [id]: { ...state.tasks[id], title, description },
      },
    }));
  },

  deleteTask: async (id) => {
    await supabase.from("tasks").delete().eq("id", id);
    set((state) => {
      const tasks = { ...state.tasks };
      const col = tasks[id]?.status!;
      delete tasks[id];
      return {
        tasks,
        columns: {
          ...state.columns,
          [col]: {
            ...state.columns[col],
            taskIds: state.columns[col].taskIds.filter((tid) => tid !== id),
          },
        },
      };
    });
  },

  finishTask: async (id) => {
    const task = get().tasks[id];
    if (!task) return;

    await supabase.from("tasks").update({ status: "done" }).eq("id", id);

    set((state) => ({
      tasks: { ...state.tasks, [id]: { ...state.tasks[id], status: "done" } },
      columns: {
        ...state.columns,
        [task.status]: {
          ...state.columns[task.status],
          taskIds: state.columns[task.status].taskIds.filter(
            (tid) => tid !== id
          ),
        },
        done: {
          ...state.columns.done,
          taskIds: [...state.columns.done.taskIds, id],
        },
      },
    }));
  },
  addTask: async (title, description, columnId, userId) => {
    const newTask = {
      title,
      description,
      status: columnId,
      user_id: userId,
    };

    const { data, error } = await supabase
      .from("tasks")
      .insert([newTask])
      .select(); // para obtener el ID generado

    if (error || !data || data.length === 0) {
      console.error("Error adding task:", error);
      return;
    }

    const insertedTask = data[0];

    const { tasks, columns } = get();

    set({
      tasks: {
        ...tasks,
        [insertedTask.id]: insertedTask,
      },
      columns: {
        ...columns,
        [columnId]: {
          ...columns[columnId],
          taskIds: [...columns[columnId].taskIds, insertedTask.id],
        },
      },
    });
  },

  moveTask: async (taskId, fromColumn, toColumn, toIndex) => {
    const { tasks, columns } = get();
    const newFromTaskIds = columns[fromColumn].taskIds.filter(
      (id) => id !== taskId
    );
    const newToTaskIds = [...columns[toColumn].taskIds];
    newToTaskIds.splice(toIndex, 0, taskId);

    // Actualiza en Supabase
    const { error } = await supabase
      .from("tasks")
      .update({ status: toColumn })
      .eq("id", taskId);

    if (error) {
      console.error("Error updating task status:", error);
      return;
    }

    // Actualiza en Zustand
    set({
      columns: {
        ...columns,
        [fromColumn]: {
          ...columns[fromColumn],
          taskIds: newFromTaskIds,
        },
        [toColumn]: {
          ...columns[toColumn],
          taskIds: newToTaskIds,
        },
      },
      tasks: {
        ...tasks,
        [taskId]: {
          ...tasks[taskId],
          status: toColumn,
        },
      },
    });
  },
}));
