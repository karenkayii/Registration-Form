<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container-fluid">
        <router-link class="navbar-brand fw-bold" to="/">VueApp</router-link>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><router-link class="nav-link" to="/">Home</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/register">Register</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/user-search">User Search</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/posts">Posts</router-link></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Page content -->
    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>
