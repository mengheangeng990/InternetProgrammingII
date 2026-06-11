<template>
  <ul class="todoLists">
    <template v-if="status === 'completed'">
      <TodoItem
        v-for="todo of completedTasks"
        :key="todo.id"
        :todo="todo"
      />
    </template>
    <template v-else>
      <TodoItem
        v-for="todo of pendingTasks"
        :key="todo.id"
        :todo="todo"
      />
    </template>
  </ul>
</template>

<script setup>
import { computed } from 'vue'
import TodoItem from './TodoItem.vue'
import { useTodoStore } from '@/stores/todo.store'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const store = useTodoStore()
const completedTasks = computed(() => store.todos.filter((todo) => todo.is_done))
const pendingTasks = computed(() => store.todos.filter((todo) => !todo.is_done))
</script>
