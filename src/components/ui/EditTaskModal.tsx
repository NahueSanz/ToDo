import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface EditTaskModalProps {
  task: { id: string; title: string; description?: string };
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string, description: string) => void;
}

export function EditTaskModal({
  task,
  isOpen,
  onClose,
  onSave,
}: EditTaskModalProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* Overlay sólido, no transparente */}
      <DialogOverlay className="fixed inset-0 backdrop-blur-sm " />
      <DialogContent className="bg-card text-card-foreground p-6 rounded-xl shadow-2xl">
        <DialogHeader>
          <DialogTitle>Editar tarea</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4">
          Título:
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título"
          />Descripción:
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descripción"
          />
        </div>

        <DialogFooter className="flex justify-end gap-2 mt-4">
          <Button
            variant="outline"
            className="cursor-pointer hover:bg-red-500"
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button
            variant="outline"
            className="cursor-pointer hover:bg-green-500"
            onClick={() => {
              onSave(title, description);
              onClose();
            }}
          >
            Guardar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
