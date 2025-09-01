import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"; // Asegurate de que esta ruta esté bien
import { Button } from "@/components/ui/button";
import { Edit, Trash2, CheckCircle } from "lucide-react";
import { Task } from "@/types";
import { useTasksStore } from "@/store/useTaskStore";
import { EditTaskModal } from "./ui/EditTaskModal";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Props {
  task: Task;
}

export function TaskCard({ task }: Props) {
  const { deleteTask, finishTask, updateTask } = useTasksStore();
  const [isEditing, setIsEditing] = useState(false);

  const getBorderColor = () => {
    switch (task.status) {
      case "todo":
        return "border-blue-500";
      case "inProgress":
        return "border-yellow-500";
      case "done":
        return "border-green-500";
      default:
        return "border-gray-300";
    }
  };

  return (
    <>
      <Card
        className={`bg-card text-card-foreground rounded-lg shadow-md p-4 border-2 ${getBorderColor()} flex flex-col gap-2`}
      >
        <CardHeader>
          <CardTitle className="text-lg">Título: {task.title}</CardTitle>
          {task.description && (
            <CardDescription>Descripción: {task.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex justify-end gap-2 mt-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  className="cursor-pointer"
                  size="icon"
                  variant="ghost"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={6}>Editar</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  className="cursor-pointer"
                  size="icon"
                  variant="ghost"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={6}>Borrar</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  className="cursor-pointer "
                  size="icon"
                  variant="ghost"
                  onClick={() => finishTask(task.id)}
                >
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={6}>Completar</TooltipContent>
            </Tooltip>
          </div>
        </CardContent>
      </Card>
      <EditTaskModal
        task={task}
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        onSave={(title, description) => updateTask(task.id, title, description)}
      />
    </>
  );
}
