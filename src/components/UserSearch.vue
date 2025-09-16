<script setup>
import { ref } from "vue";

const userId = ref("");
const user = ref(null);
const loading = ref(false);
const error = ref(null);

async function handleSubmit() {
  loading.value = true;
  error.value = null;
  user.value = null;

  if (!userId.value) {
    error.value = "User ID is required";
    loading.value = false;
    return;
  }

  try {
    const result = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId.value}`
    );
    if (!result.ok) throw new Error("User not found");
    const data = await result.json();
    user.value = data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="d-flex justify-content-center">
    <div class="card shadow-lg p-4" style="width: 28rem;">
      <h3 class="mb-4 text-primary text-center">User Search</h3>

      <form @submit.prevent="handleSubmit">
        <label for="userId" class="form-label">User ID</label>
        <input
          v-model="userId"
          id="userId"
          placeholder="Enter User ID (1–10)"
          type="number"
          class="form-control"
        />
        <button class="btn btn-success w-100 mt-3" :disabled="loading">
          {{ loading ? "Searching..." : "Fetch User" }}
        </button>
      </form>

      <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>

      <div v-if="user" class="alert alert-success mt-3">
        <h5>{{ user.name }}</h5>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Phone:</strong> {{ user.phone }}</p>
        <p><strong>Company:</strong> {{ user.company.name }}</p>
      </div>
    </div>
  </div>
</template>
