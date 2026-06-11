import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { apolloClient } from '@/apollo/client'
import { GET_TODOS, ADD_TODO, TOGGLE_TODO, DELETE_TODO, TODOS_SUB } from '@/graphql/todos'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])
  const loading = ref(false)
  const error = ref(null)
  let unsubscribeRealtime = null

  const countTodos = computed(() => todos.value.length)

  async function fetchTodos() {
    loading.value = true
    error.value = null
    try {
      const { data } = await apolloClient.query({
        query: GET_TODOS,
        fetchPolicy: 'network-only',
      })
      todos.value = data.todos
    } catch (e) {
      error.value = e.message ?? 'Failed to load todos'
    } finally {
      loading.value = false
    }
  }

  async function addTodo(title) {
    const clean = title.trim()
    if (!clean) return

    try {
      await apolloClient.mutate({
        mutation: ADD_TODO,
        variables: { title: clean },
      })
      await fetchTodos()
    } catch (e) {
      console.error('Failed to add todo:', e)
    }
  }

  async function toggleTodo(todo) {
    try {
      await apolloClient.mutate({
        mutation: TOGGLE_TODO,
        variables: { id: todo.id, done: !todo.is_done },
      })
      await fetchTodos()
    } catch (e) {
      console.error('Failed to toggle todo:', e)
    }
  }

  async function deleteTodo(id) {
    try {
      await apolloClient.mutate({
        mutation: DELETE_TODO,
        variables: { id },
      })
      await fetchTodos()
    } catch (e) {
      console.error('Failed to delete todo:', e)
    }
  }

  async function clearAll() {
    const ids = todos.value.map((todo) => todo.id)
    try {
      await Promise.all(
        ids.map((id) =>
          apolloClient.mutate({
            mutation: DELETE_TODO,
            variables: { id },
          })
        )
      )
      todos.value = []
    } catch (e) {
      console.error('Failed to clear todos:', e)
    }
  }

  function startRealtime() {
    if (unsubscribeRealtime) return

    const observable = apolloClient.subscribe({ query: TODOS_SUB })
    const subscription = observable.subscribe({
      next({ data }) {
        if (data?.todos) todos.value = data.todos
      },
      error(err) {
        console.error('Subscription error', err)
      },
    })

    unsubscribeRealtime = () => subscription.unsubscribe()
  }

  function stopRealtime() {
    if (unsubscribeRealtime) {
      unsubscribeRealtime()
      unsubscribeRealtime = null
    }
  }

  return {
    todos,
    loading,
    error,
    countTodos,
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearAll,
    startRealtime,
    stopRealtime,
  }
})
