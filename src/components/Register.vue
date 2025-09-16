<script setup>
import { ref } from "vue";

const name = ref("");
const email = ref("");
const password = ref("");
const errors = ref({});

function validateForm() {
  errors.value = {};

  if (!name.value.trim()) errors.value.name = "Name is required";
  if (!email.value.trim()) errors.value.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))
    errors.value.email = "Invalid email address";

  if (!password.value.trim()) errors.value.password = "Password is required";
  else if (password.value.length < 6)
    errors.value.password = "Password must be at least 6 characters";

  return Object.keys(errors.value).length === 0;
}

function handleRegister() {
  if (validateForm()) {
    alert(`Registered: ${name.value} (${email.value})`);
    name.value = "";
    email.value = "";
    password.value = "";
  }
}
</script>

<template>
  <div class="d-flex justify-content-center">
    <div class="card shadow-lg p-4" style="width: 28rem;">
      <h3 class="text-center text-success mb-4">Register</h3>
      <form @submit.prevent="handleRegister">
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input v-model="name" type="text" class="form-control" />
          <small class="text-danger" v-if="errors.name">{{ errors.name }}</small>
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" />
          <small class="text-danger" v-if="errors.email">{{ errors.email }}</small>
        </div>

        <div class="mb-3">
          <label class="form-label">Password</label>
          <input v-model="password" type="password" class="form-control" />
          <small class="text-danger" v-if="errors.password">{{ errors.password }}</small>
        </div>

        <button class="btn btn-success w-100">Register</button>
      </form>
    </div>
  </div>
</template>
