<template>
  <h1>Food</h1>
  <div class="food-grid">
    <FoodItem />
    <FoodItem2 />
  </div>
</template>

<script setup>
import FoodItem from './components/FoodItem.vue'
import FoodItem2 from './components/FoodItem2.vue'
</script>

<style scoped>
.food-grid {
  display: flex;
  gap: 12px;
}
</style>