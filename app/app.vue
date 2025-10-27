<template>
  <div>
    <template v-for="(item, index) in hoge" :key="index">
      <p>{{ item.foo }}</p><button @click="item.foo = 'clicked'">button</button>
      <p>{{ item.bar }}</p>
    </template>
  </div>
</template>

<script setup lang="ts">
const { hoge } = useHoge();
</script>