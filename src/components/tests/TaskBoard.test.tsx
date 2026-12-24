import { render, screen, within } from "@testing-library/react";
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

const renderBoard = (tasks: Task[]) =>
  render(
    <IntlProvider locale="en" messages={enMessages}>
      <MemoryRouter>
        <TaskBoard tasks={tasks} handleDeleteTask={jest.fn()} />
      </MemoryRouter>
    </IntlProvider>,
  );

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
});
