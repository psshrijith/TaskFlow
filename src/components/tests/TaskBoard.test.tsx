import { fireEvent, render, screen, within } from "@testing-library/react";
import { IntlProvider } from "react-intl";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, jest } from "@jest/globals";
import enMessages from "../../en.json";
import type { Task } from "../../types/types";
import TaskBoard from "../TaskBoard";

const makeTask = (id: string, title: string, taskStatus: Task["taskStatus"]): Task => ({
  id,
  title,
  description: "",
  taskStatus,
  priority: "medium",
  dueDate: "",
  tags: [],
});

const handleMoveTask = jest.fn();

const renderBoard = (tasks: Task[]) =>
  render(
    <IntlProvider locale="en" messages={enMessages}>
      <MemoryRouter>
        <TaskBoard
          tasks={tasks}
          handleDeleteTask={jest.fn()}
          handleMoveTask={handleMoveTask}
        />
      </MemoryRouter>
    </IntlProvider>,
  );

// jsdom has no dataTransfer, so use a simple stand-in
const dragCard = (title: string, columnName: string) => {
  const store: Record<string, string> = {};
  const dataTransfer = {
    setData: (type: string, value: string) => {
      store[type] = value;
    },
    getData: (type: string) => store[type] ?? "",
  };
  const target = screen.getByRole("region", { name: columnName });

  fireEvent.dragStart(screen.getByRole("link", { name: title }), { dataTransfer });
  fireEvent.dragOver(target, { dataTransfer });
  fireEvent.drop(target, { dataTransfer });
};

const column = (name: string) => within(screen.getByRole("region", { name }));

describe("TaskBoard", () => {
  it("puts each task in the column for its status", () => {
    renderBoard([
      makeTask("1", "Plan", "todo"),
      makeTask("2", "Build", "in-progress"),
      makeTask("3", "Test", "in-progress"),
    ]);

    expect(column("Todo").getAllByRole("link")).toHaveLength(1);
    expect(column("Todo").getByRole("link", { name: "Plan" })).toBeTruthy();
    expect(column("In Progress").getAllByRole("link")).toHaveLength(2);
    expect(column("Completed").getByText("No tasks here")).toBeTruthy();
  });

  it("asks to move a task only when it lands in a different column", () => {
    renderBoard([makeTask("1", "Plan", "todo")]);

    dragCard("Plan", "Todo");
    expect(handleMoveTask).not.toHaveBeenCalled();

    dragCard("Plan", "Completed");
    expect(handleMoveTask).toHaveBeenCalledTimes(1);
    expect(handleMoveTask).toHaveBeenCalledWith("1", "done");
  });
});
