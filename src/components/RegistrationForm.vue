<template>
    <div class = "d-flex justify-content-center align-items-center vh-100">
        <div class = "card shadow-lg p-4" style="width: 28rem;">
            <h2 class = "mb-4 text-primary text-center">User Registration</h2>
            <form  @submit.prevent="handleSubmit" class =  "needs-validation" novalidate>
                <!--Name-->
                <div class ="mb-3">
                    <label for = "name" class = "form-label">Full Name</label>
                    <input type = "text" id="name" class="form-control"
                    v-model="formData.name"
                    placeholder="Enter your name" required>
                </div>
                <!--Email-->
                <div class ="mb-3">
                    <label for = "email" class = "form-label">Email</label>
                    <input type = "text" id="email" class="form-control"
                    v-model="formData.email"
                    placeholder="Enter your email" required>
                </div>
                <!--Gender-->
                <div class = "mb-3">
                    <label class ="form-label">Gender</label>
                    <select v-model = "formData.gender" class="form-select" required>
                        <option disabled value = "">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                    </select>
                </div>
                <!--checkbox-->
                <div class ="form-check mb-3">
                    <input class = "form-check-input" type="checkbox" id="terms" v-model="formData.agree"/>
                    <label class = "form-check-label" for ="terms">
                        I agree to the terms
                    </label>
                </div>
                <button type="submit" class = "btn btn-primary w-100">Register</button>
            </form>
            <div v-if = "submitted" class="alert alert-success mt-4">
                <h5> Form Submitted!</h5>
                <p><strong>Name: </strong>{{ formData.name }}</p>
                <p><strong>Email: </strong>{{ formData.email }}</p>
                <p><strong>Gender: </strong>{{ formData.gender }}</p>
                <p><strong>Agree: </strong>{{ formData.agree ?'Yes':'No'}}</p>
             </div>
        </div>

    </div>
</template>
    <script setup>
import { reactive,ref } from 'vue';

    const formData = reactive({
        name: '',
        email: '',
        gender: '',
        agree: false,
    })
    const submitted = ref(false)
    function handleSubmit(){
        if(!FormDataEvent.name || !formData.email || !formData.gender){
            alert("Please fill out all required fields");
            return;
        }
        submitted.value = true;
    }
</script>