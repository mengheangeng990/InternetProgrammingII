<template>
  <li class="list">
    <input type="checkbox" :checked="todo.is_done" @change="toggleTodo" />
    <span class="task" :class="{ done: props.todo.is_done }">{{ props.todo.title }}</span>
    <button class="delete-button" @click="deleteTodo">Delete</button>
  </li>
</template>

<script setup>
import { useTodoStore } from '@/stores/todo.store'

const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

const todoStore = useTodoStore()

const toggleTodo = () => {
  todoStore.toggleTodo(props.todo)
}

const deleteTodo = () => {
  todoStore.deleteTodo(props.todo.id)
}
</script>

<style scoped>
.done {
  text-decoration: line-through;
  opacity: 0.7;
}
.delete-button {
  margin-left: 0.75rem;
  background: transparent;
  border: 1px solid #d33;
  color: #d33;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  cursor: pointer;
}
</style>
