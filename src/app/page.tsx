"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { KanbanBoard } from "@/components/kanbanBoard";
import { Login } from "@/components/login";
import { useTasksStore } from "@/store/useTaskStore";

export default function TasksPage() {
  const { session } = useAuth();
  const fetchTasks = useTasksStore((state) => state.fetchTasks);

  useEffect(() => {
    if (session?.user.id) {
      fetchTasks(session.user.id);
    }
  }, [session?.user.id, fetchTasks]);

  if (!session) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Login />
      </div>
    );
  }

  return (
    <div className="p-4">
      <KanbanBoard />
    </div>
  );
}
