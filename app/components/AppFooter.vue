<script setup lang="ts">
const columns = [
  {
    label: 'Features',
    children: [
      {
        label: 'Calendar',
        to: '/features#scheduling'
      },
      {
        label: 'Record keeping',
        to: '/features#records'
      },
      {
        label: 'Billing and inventory',
        to: '/features#operations'
      },
      {
        label: 'Customer portal',
        to: '/features#parents'
      }
    ]
  },
  {
    label: 'Resources',
    children: [
      {
        label: 'Docs',
        to: '/docs/getting-started'
      },
      {
        label: 'Sign in',
        to: 'https://app.lucy.vet'
      }
    ]
  },
  {
    label: 'Company',
    children: [
      {
        label: 'Pricing',
        to: '/pricing'
      },
      {
        label: 'Get started',
        to: '/get-started'
      }
    ]
  }
]
</script>

<template>
  <USeparator class="h-px">
    <NuxtPicture
      src="app-logo.svg"
      :width="140"
      :img-attrs="{ alt: 'Lucy VPMS logo' }"
    />
  </USeparator>

  <UFooter :ui="{ top: 'border-b border-default mt-8' }">
    <template #top>
      <UContainer>
        <UFooterColumns :columns="columns" />
      </UContainer>
    </template>

    <template #left>
      <p class="text-muted text-sm">
        Jaiden DeChon • © {{ new Date().getFullYear() }}
      </p>
    </template>
  </UFooter>
</template>
