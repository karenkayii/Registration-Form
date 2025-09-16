<script setup>
import { ref, onMounted } from "vue";

const posts = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    if (!res.ok) throw new Error("Failed to fetch posts");
    posts.value = await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <h3 class="mb-3 text-success">Latest Posts</h3>

    <div v-if="loading" class="alert alert-info">Loading posts...</div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="row">
      <div v-for="post in posts" :key="post.id" class="col-md-6 mb-3">
        <div class="card shadow-sm p-3">
          <h5>{{ post.title }}</h5>
          <p>{{ post.body }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
