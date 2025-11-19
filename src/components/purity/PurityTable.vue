<template>
  <div class="purity-table-wrapper">
    <div v-if="title || $slots.header" class="table-header">
      <slot name="header">
        <div class="table-title-section">
          <h3 class="table-title">{{ title }}</h3>
          <p v-if="subtitle" class="table-subtitle">{{ subtitle }}</p>
        </div>
      </slot>
    </div>

    <div class="table-container">
      <table class="purity-table">
        <thead>
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              :style="{ width: column.width }"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in data" :key="index" @click="$emit('row-click', item)">
            <td v-for="column in columns" :key="column.key">
              <slot :name="'cell-' + column.key" :item="item" :value="item[column.key]">
                {{ item[column.key] }}
              </slot>
            </td>
          </tr>
          <tr v-if="data.length === 0">
            <td :colspan="columns.length" class="empty-state">
              {{ emptyText }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showPagination" class="table-footer">
      <div class="pagination-info">
        Affichage {{ (currentPage - 1) * itemsPerPage + 1 }}-{{ Math.min(currentPage * itemsPerPage, totalItems) }} sur {{ totalItems }}
      </div>
      <div class="pagination-controls">
        <v-btn
          icon="mdi-chevron-left"
          variant="text"
          size="small"
          :disabled="currentPage === 1"
          @click="$emit('page-change', currentPage - 1)"
        ></v-btn>
        <span class="pagination-current">{{ currentPage }}</span>
        <v-btn
          icon="mdi-chevron-right"
          variant="text"
          size="small"
          :disabled="currentPage >= Math.ceil(totalItems / itemsPerPage)"
          @click="$emit('page-change', currentPage + 1)"
        ></v-btn>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PurityTable',
  props: {
    title: {
      type: String,
      default: ''
    },
    subtitle: {
      type: String,
      default: ''
    },
    columns: {
      type: Array,
      required: true,
      // Expected format: [{ key: 'name', label: 'Name', width: '200px' }]
    },
    data: {
      type: Array,
      required: true
    },
    emptyText: {
      type: String,
      default: 'Aucune donnée disponible'
    },
    showPagination: {
      type: Boolean,
      default: false
    },
    currentPage: {
      type: Number,
      default: 1
    },
    itemsPerPage: {
      type: Number,
      default: 10
    },
    totalItems: {
      type: Number,
      default: 0
    }
  },
  emits: ['row-click', 'page-change']
};
</script>

<style scoped>
.purity-table-wrapper {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(233, 237, 247, 0.5);
  overflow: hidden;
}

.table-header {
  padding: 24px 24px 16px;
  border-bottom: 1px solid #E9EDF7;
}

.table-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #2D3748;
}

.table-subtitle {
  margin: 4px 0 0;
  font-size: 14px;
  color: #A0AEC0;
  font-weight: 500;
}

.table-container {
  overflow-x: auto;
}

.purity-table {
  width: 100%;
  border-collapse: collapse;
}

.purity-table thead th {
  padding: 16px 24px;
  text-align: left;
  font-size: 11px;
  font-weight: 600;
  color: #A0AEC0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: #F8F9FA;
  border-bottom: 2px solid #E9EDF7;
  white-space: nowrap;
}

.purity-table tbody tr {
  transition: all 0.2s ease;
  cursor: pointer;
}

.purity-table tbody tr:hover {
  background: #F8F9FA;
}

.purity-table tbody td {
  padding: 16px 24px;
  font-size: 14px;
  color: #2D3748;
  border-bottom: 1px solid #E9EDF7;
}

.purity-table tbody tr:last-child td {
  border-bottom: none;
}

.empty-state {
  text-align: center;
  padding: 48px 24px !important;
  color: #A0AEC0;
  font-style: italic;
}

.table-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid #E9EDF7;
  background: #F8F9FA;
}

.pagination-info {
  font-size: 13px;
  color: #A0AEC0;
  font-weight: 500;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pagination-current {
  min-width: 32px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #2D3748;
}

/* Responsive */
@media (max-width: 768px) {
  .table-header {
    padding: 16px;
  }

  .purity-table thead th,
  .purity-table tbody td {
    padding: 12px 16px;
    font-size: 12px;
  }

  .table-footer {
    flex-direction: column;
    gap: 12px;
    padding: 12px 16px;
  }
}
</style>
