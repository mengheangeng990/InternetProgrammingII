import { defineStore } from "pinia";
import axios from "axios";

const API_BASE_URL = "http://localhost:3000";

export const useTodoStore = defineStore("todo", {
  state: () => ({
    todos: [],
  }),
  getters: {
    countTodos: (state) => state.todos.length,
  },
  actions: {
    async fetchTodos() {
      try {
        const response = await axios.get('http://localhost:3100/tasks');
        this.todos = response.data; // assuming the API returns an array of todos
      } catch (error) {
        console.error('Failed to fetch todos:', error);
      }
    },
    async toggleStatus(id) {
      try {
        const todo = this.todos.find((t) => t.id === id);
        if (!todo) return;

        const isCompleted = todo.completed || todo.completedAt != null;

        if (isCompleted) {
          await axios.patch(`${API_BASE_URL}/tasks/${id}/pending`);
          todo.completed = false;
          todo.completedAt = null;
        } else {
          await axios.patch(`${API_BASE_URL}/tasks/${id}/done`);
          todo.completed = true;
          todo.completedAt = new Date().toISOString();
        }
      } catch (error) {
        console.error("Failed to toggle task status:", error);
      }
    },
    async addTodo(todoData) {
      // Add locally first so UI updates immediately (useful when backend is down)
      const localTodo = {
        id: Date.now(),
        name: todoData.name || todoData,
        completed: false,
        completedAt: null,
      };
      this.todos.push(localTodo);

      try {
        const response = await axios.post(`${API_BASE_URL}/tasks`, {
          name: localTodo.name,
          description: todoData.description || "description",
          user: todoData.user || { id: 1 },
        });

        // Replace local temp record with server record (if provided)
        const index = this.todos.findIndex((t) => t.id === localTodo.id);
        if (index >= 0) {
          this.todos.splice(index, 1, response.data);
        }
      } catch (error) {
        console.error("Failed to add todo (server):", error);
        // Keep local todo so user still sees it
      }
    },
    async deleteTodo(id) {
      try {
        await axios.delete(`${API_BASE_URL}/tasks/${id}`);
        const index = this.todos.findIndex((t) => t.id === id);
        if (index >= 0) {
          this.todos.splice(index, 1);
        }
      } catch (error) {
        console.error("Failed to delete todo:", error);
      }
    },
    async clearAll() {
      // Clear each task on the server (for APIs that do not support bulk delete)
      const ids = this.todos.map((t) => t.id).filter(Boolean);
      await Promise.all(
        ids.map((id) =>
          axios
            .delete(`${API_BASE_URL}/tasks/${id}`)
            .catch((error) => {
              console.warn(`Failed to delete task ${id}:`, error);
            })
        )
      );

      // Always clear local cache so UI updates immediately.
      this.todos = [];
    },
  },
});
