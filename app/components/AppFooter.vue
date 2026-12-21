<script setup lang="ts">
import type { FooterColumn } from '@nuxt/ui'

const linkColumns: FooterColumn[] = [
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

// Footer links never show Nuxt UI's current-page color: the header already
// shows where you are, and every Features link points into /features, so all
// four lit up together there.
const columns = linkColumns.map((column) => ({
  ...column,
  children: column.children?.map((link) => ({ ...link, active: false }))
}))
</script>

<template>
  <USeparator class="h-px">
    <!-- A plain <img> with a root-relative path: the SVG needs no resizing, and
    the image service's relative "app-logo.svg" didn't load on every page. -->
    <img
      src="/app-logo.svg"
      alt="Lucy VPMS logo"
      width="140"
      height="122"
      loading="lazy"
      decoding="async"
      class="block w-[140px] h-auto"
    >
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
