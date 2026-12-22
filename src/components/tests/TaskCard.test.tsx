import { fireEvent, render, screen } from "@testing-library/react";
import { IntlProvider } from "react-intl";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import enMessages from "../../en.json";
import type { TaskCardProps } from "../../types/types";
import TaskCard from "../TaskCard";

const handleDeleteTask = jest.fn();

const baseProps: TaskCardProps = {
  id: "task-1",
  title: "Build the dashboard",
  description: "<p>Implement the <strong>dashboard</strong> layout.</p>",
  tags: ["frontend", "ui"],
  status: "in-progress",
  priority: "high",
  dueDate: "2026-09-10",
  handleDeleteTask,
};

const renderCard = (props: Partial<TaskCardProps> = {}) =>
  render(
    <IntlProvider locale="en" messages={enMessages}>
      <MemoryRouter>
        <TaskCard {...baseProps} {...props} />
      </MemoryRouter>
    </IntlProvider>,
  );

describe("TaskCard", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 8, 1, 12));
    handleDeleteTask.mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders task details, with the description as plain text", () => {
    renderCard();

    expect(screen.getByText("Build the dashboard")).toBeTruthy();
    expect(screen.getByText("Implement the dashboard layout.")).toBeTruthy();
    expect(screen.getByText("In Progress")).toBeTruthy();
    expect(screen.getByText("High")).toBeTruthy();
    expect(screen.getByText("Sep 10")).toBeTruthy();
    expect(screen.getByText("frontend")).toBeTruthy();
    expect(screen.getByText("ui")).toBeTruthy();
  });

  it("links to the task details page", () => {
    renderCard();

    expect(
      screen.getByRole("link", { name: "Build the dashboard" }).getAttribute("href"),
    ).toBe("/task/task-1");
  });

  it("shows friendly and missing due dates", () => {
    const { unmount } = renderCard({ dueDate: "2026-09-01" });
    expect(screen.getByText("Today")).toBeTruthy();
    unmount();

    const second = renderCard({ dueDate: "2026-09-02" });
    expect(screen.getByText("Tomorrow")).toBeTruthy();
    second.unmount();

    renderCard({ dueDate: "" });
    expect(screen.getByText("No due date")).toBeTruthy();
  });

  it("marks past tasks as overdue unless they are done", () => {
    const { unmount } = renderCard({ dueDate: "2026-08-31" });
    expect(screen.getByText(/Overdue/)).toBeTruthy();
    unmount();

    renderCard({ dueDate: "2026-08-31", status: "done" });
    expect(screen.queryByText(/Overdue/)).toBeNull();
  });

  it("calls handleDeleteTask when the delete button is clicked", () => {
    renderCard();

    fireEvent.click(screen.getByRole("button", { name: /delete task/i }));

    expect(handleDeleteTask).toHaveBeenCalledWith("task-1");
  });
});
