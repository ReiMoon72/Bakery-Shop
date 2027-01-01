<template>
  <header class="font-DMSerifDisplay p-5 text-3xl text-center">
    <p>Customer feedback</p>
  </header>

  <main class="font-san">
    <div class="grid grid-cols-3 place-items-center gap-5 p-5">
      <div
        class="bg-charcoal text-white rounded-md p-2.5 flex flex-col gap-1"
        v-for="rate in sellerFeedbacks"
        :key="rate.rateID"
      >
        <p class="text-honey text-[22px]">{{ rate.starFeedback }}</p>
        <p class="text-[12px]">{{ rate.customerFeedback }}</p>
        <b class="text-[12px]">{{ rate.customerName }}</b>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
const sellerFeedbacks = ref([
  {
    rateID: 1,
    starFeedback: "★★★★★",
    customerFeedback:
      "The cake looked exactly like the design I sent, and it tasted as good as it looked. Everyone kept taking pictures!",
    customerName: "Angela Reyes",
  },
  {
    rateID: 2,
    starFeedback: "★★★★★",
    customerFeedback:
      "I only had a rough idea, and the team turned it into something beautiful. The flavor was moist and not too sweet!",
    customerName: "Mark Villanueva",
  },
  {
    rateID: 3,
    starFeedback: "★★★★★",
    customerFeedback:
      "Our wedding cake was elegant and delicious. Our guests are still talking about it!",
    customerName: "Patricia and Joshua Santos",
  },
  {
    rateID: 4,
    starFeedback: "★★★★★",
    customerFeedback:
      "The staff patiently helped us choose the flavors and design. It arrived on time and in perfect condition",
    customerName: "Camille Navarro",
  },
  {
    rateID: 5,
    starFeedback: "★★★★★",
    customerFeedback:
      "My daughter's eyes lit up when she saw her cake. It was soft, creamy, and gone in minutes!",
    customerName: "Liza Mendoza",
  },
  {
    rateID: 6,
    starFeedback: "★★★★★",
    customerFeedback:
      "The croissants were flaky, buttery, and fresh. I'll definitely be back for more",
    customerName: "Sophia Garcia",
  },
]);
</script>
