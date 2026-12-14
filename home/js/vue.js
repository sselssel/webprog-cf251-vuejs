const app = Vue.createApp({
  data() {
    return {
      message: "CSS and Javascript in their own folders/files",
      images: [
        "https://www.w3schools.com/vue/img_burrito.svg",
        "https://www.w3schools.com/vue/img_salad.svg",
        "https://www.w3schools.com/vue/img_cake.svg"
      ]
    }
  }
})
app.mount('#app')
