<template>
  <div class="container">
    <AddTodo @added="handleAddTodo" />

    <section class="task-section">
      <div class="section-header">
        <h3>Pending Tasks</h3>
        <span class="section-badge">{{ pendingCount }}</span>
      </div>
      <TodoLists status="pending" />
    </section>

    <section class="task-section">
      <div class="section-header">
        <h3>Completed Tasks</h3>
        <span class="section-badge">{{ completedCount }}</span>
      </div>
      <TodoLists status="completed" />
    </section>

    <div class="pending-tasks">
      <span>
        You have <span class="pending-num">{{ pendingCount }}</span> tasks pending.
      </span>
      <button class="clear-button" @click="clearAllTodos">Clear All</button>
    </div>
  </div>
</template>
<script setup>
import { computed, onMounted } from 'vue'
import AddTodo from './components/AddTodo.vue'
import TodoLists from './components/TodoList.vue'
import { useTodoStore } from '@/stores/todo.store'

const store = useTodoStore()
const pendingCount = computed(() => store.todos.filter((todo) => !todo.is_done).length)
const completedCount = computed(() => store.todos.filter((todo) => todo.is_done).length)

const handleAddTodo = async (todo) => {
  await store.addTodo(todo)
}

const clearAllTodos = async () => {
  await store.clearAll()
}

onMounted(() => {
  store.fetchTodos()
})
</script>
<style>
@import "https://unicons.iconscout.com/release/v4.0.0/css/line.css";
</style>
