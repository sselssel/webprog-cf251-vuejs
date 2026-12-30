<template>
  <h1>Food</h1>
  <div class="food-grid">
    <FoodItem />
    <FoodItem />
    <FoodItem />
  </div>
</template>

<script setup>
import FoodItem from './components/FoodItem.vue'
</script>

<style scoped>
.food-grid {
  display: flex;
  gap: 12px;
}
</style>