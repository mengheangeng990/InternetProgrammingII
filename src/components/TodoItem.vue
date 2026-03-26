<template>
  <li class="list">
    <input type="checkbox" :checked="todo.completedAt != null" @change="toggleStatus(todo.id)" />
    <span class="task">{{ todo.name }}</span>
    <i class="uil" :class="icon"></i>
  </li>
</template>
<script>
import { useTodoStore } from "../stores/todo";
export default {
  setup() {
    const todoStore = useTodoStore();
    return { todoStore };
  },
  props: ["todo", "icon"],
  methods: {
    toggleStatus(todoId) {
      this.todoStore.toggleStatus(todoId);
    },
  },
};
</script>
