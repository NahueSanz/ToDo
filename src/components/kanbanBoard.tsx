"use client";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useTasksStore } from "@/store/useTaskStore";
import { TaskCard } from "./taskCard";
import { TaskStatus } from "@/types";

export function KanbanBoard() {
  const { columns, tasks, moveTask } = useTasksStore();

  const handleDragEnd = (result: any) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    moveTask(
      draggableId,
      source.droppableId as TaskStatus,
      destination.droppableId as TaskStatus,
      destination.index
    );
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex gap-6 w-full max-w-7xl mx-auto px-4">
        {Object.values(columns).map((col) => (
          <Droppable key={col.id} droppableId={col.id}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex-1  rounded-lg p-4 min-h-[500px]"
              >
                <h2 className="font-bold text-lg mb-4 text-center">
                  {col.title}
                </h2>
                {col.taskIds.map((taskId, index) => {
                  const task = tasks[taskId];
                  return (
                    <Draggable key={taskId} draggableId={taskId} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="mb-3"
                        >
                          <TaskCard task={task} />
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
