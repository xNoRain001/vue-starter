<template>
  <UDashboardNavbar title="大厅" :toggle="false">
    <template #leading>
      <UDashboardSidebarCollapse />
    </template>
    <template #right>
      <IndexThemePicker />
    </template>
  </UDashboardNavbar>
</template>

<script lang="ts" setup></script>
