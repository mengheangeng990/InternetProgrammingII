<template>
  <div class="input-field">
    <textarea
      v-model="text"
      @keydown.enter.prevent="addTodo"
      placeholder="Enter your new todo"
    ></textarea>
    <i class="uil uil-notes note-icon"></i>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const text = ref('')
const emit = defineEmits(['added'])

const addTodo = () => {
  const value = text.value.trim()
  if (!value) return
  emit('added', value)
  text.value = ''
}
</script>
