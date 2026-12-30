<template>
  <h1>My Page</h1>
  <PersonalProfile />
  <div class="food-grid">
    <FoodItem />
    <FoodItem2 />
  </div>
</template>

<script setup>
import PersonalProfile from './components/PersonalProfile.vue'
import FoodItem from './components/FoodItem.vue'
import FoodItem2 from './components/FoodItem2.vue'
</script>

<style scoped>
.food-grid {
  display: flex;
  gap: 12px;
}
</style>