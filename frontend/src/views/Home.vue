<template>
  <div class="home">
    <h1>Welcome to the Home Page</h1>
    <p>This is the home view of our application.</p>
    <form @submit.prevent="submitForm">
      <input v-model="inputData" placeholder="Enter some data" />
      <button type="submit">Submit</button>
    </form>
    <p v-if="responseData">Response: {{ responseData }}</p>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import api from '../services/api';

export default defineComponent({
  name: 'Home',
  setup() {
    const inputData = ref('');
    const responseData = ref('');

    const submitForm = async () => {
      try {
        const response = await api.submitData(inputData.value);
        responseData.value = response.data;
      } catch (error) {
        console.error('Error submitting data:', error);
      }
    };

    return {
      inputData,
      responseData,
      submitForm,
    };
  },
});
</script>

<style scoped>
.home {
  text-align: center;
}
</style>