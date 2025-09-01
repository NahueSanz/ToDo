"use client";

import { useState } from "react";
import { useTasksStore } from "../store/useTaskStore";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export function AddTask({
  focusRef,
}: {
  focusRef?: React.RefObject<HTMLInputElement | null>; // ahora permite null
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { session } = useAuth();
  const addTask = useTasksStore((state) => state.addTask);

  const handleAdd = () => {
    if (!title.trim() || !session?.user.id) return;

    addTask(title, description, "todo", session.user.id);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={focusRef}
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded"
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 rounded"
      />
      <Button
        onClick={handleAdd}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Agregar Tarea
      </Button>
    </div>
  );
}
