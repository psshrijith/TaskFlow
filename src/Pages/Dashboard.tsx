import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faSearch } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../components/Modal";
import TaskBoard from "../components/TaskBoard";
import EmptyState from "../components/EmptyState";
import type { RootState, AppDispatch } from "../store";
import { fetchTasksRequest, deleteTaskRequest, updateTaskRequest } from "../store/slices/taskSlice";
import Loader from "../components/Loader";
import type { TaskStatus } from "../types/types";

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();

  const token =
    useSelector((state: RootState) => state.auth.token) ||
    localStorage.getItem("supabase_token");
  const { tasks, isLoading } = useSelector((state: RootState) => state.tasks);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const filteredTasks =
    searchValue.trim() === ""
      ? tasks
      : tasks.filter(
          (item) =>
            item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
            item.description.toLowerCase().includes(searchValue.toLowerCase()),
        );

  useEffect(() => {
    if (token) {
      dispatch(fetchTasksRequest({ token }));
    }
  }, [dispatch, token]);

  const handleDeleteTask = (id: string | number) => {
    dispatch(deleteTaskRequest({ token: token || '', id: String(id) }));
  };

  const handleMoveTask = (id: string, status: TaskStatus) => {
    dispatch(updateTaskRequest({id: id, changes: {taskStatus: status}, token: token || undefined}))
    console.log("Move", id, "to", status);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  return (
    <>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-5 sm:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
            Workspace
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
            My tasks
          </h1>
        </div>

        <div className="flex justify-between gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-gray-200"
            onClick={() => setIsOpenModal(true)}
          >
            <FontAwesomeIcon icon={faPlus} />
            Create Task
          </button>

          <div className="relative">
            <FontAwesomeIcon
              icon={faSearch}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchValue}
              placeholder="Search tasks"
              onChange={handleSearch}
              className="w-full rounded-lg border border-white/20 bg-zinc-900 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-gray-400"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center">
        {isOpenModal && (
          <Modal isOpenModal={isOpenModal} setIsOpenModal={setIsOpenModal} />
        )}
      </div>

      {isLoading ? (
        <Loader message="Loading tasks..." />
      ) : filteredTasks.length > 0 ? (
        <TaskBoard
          tasks={filteredTasks}
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
        />
      ) : (
        <EmptyState
          title="No tasks yet"
          description="Create your first task to start organizing your work."
        />
      )}
    </>
  );
};

export default Dashboard;

