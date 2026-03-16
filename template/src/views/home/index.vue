<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 11:46:18
 * @Description: 
 * @FilePath: /rapid-framework/src/pages/home/index.vue
-->
<script setup lang="ts">
import draggable from 'vuedraggable'

let myArray = ref([
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' },
  { id: 3, name: 'Jim' },
  { id: 4, name: 'Joe' },
  { id: 5, name: 'Jill' },
  { id: 6, name: 'Jessie' },
  { id: 7, name: 'Jenny' },
])
</script>
<template>
  <h1>Home</h1>
  <!-- <router-link to="/about">About</router-link> -->
  <draggable v-model="myArray" group="people" item-key="id">
    <template #item="{ element }">
      <div>{{ element.name }}</div>
    </template>
  </draggable>
</template>
