import { defineStore } from "pinia";
import axios from "axios";

const API_BASE_URL = "http://localhost:3100";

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

        if (todo.completedAt != null) {
          await axios.patch(`${API_BASE_URL}/tasks/${id}/pending`);
          todo.completedAt = null;
        } else {
          await axios.patch(`${API_BASE_URL}/tasks/${id}/done`);
          todo.completedAt = new Date().toISOString();
        }
      } catch (error) {
        console.error("Failed to toggle task status:", error);
      }
    },
    async addTodo(todoData) {
      try {
        const response = await axios.post(`${API_BASE_URL}/tasks`, {
          name: todoData.name || todoData,
          description: todoData.description || "description",
          user: todoData.user || { id: 1 },
        });
        this.todos.push(response.data);
      } catch (error) {
        console.error("Failed to add todo:", error);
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
    clearAll() {
      this.todos = [];
    },
  },
});
