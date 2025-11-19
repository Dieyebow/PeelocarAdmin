<template>
  <div class="purity-stats-card">
    <div class="stats-icon" :style="{ background: iconBg }">
      <v-icon :icon="icon" color="white" size="22"></v-icon>
    </div>
    <div class="stats-content">
      <p class="stats-label">{{ label }}</p>
      <div class="stats-info">
        <h3 class="stats-value">{{ value }}</h3>
        <div v-if="growth" class="stats-growth" :class="growth > 0 ? 'positive' : 'negative'">
          <v-icon size="16">{{ growth > 0 ? 'mdi-arrow-up' : 'mdi-arrow-down' }}</v-icon>
          <span>{{ Math.abs(growth) }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StatsCard',
  props: {
    icon: {
      type: String,
      required: true
    },
    iconBg: {
      type: String,
      default: 'linear-gradient(135deg, #4318FF 0%, #6B46C1 100%)'
    },
    label: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number],
      required: true
    },
    growth: {
      type: Number,
      default: null
    }
  }
};
</script>

<style scoped>
.purity-stats-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  transition: all 0.3s ease;
  border: 1px solid rgba(233, 237, 247, 0.5);
}

.purity-stats-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.stats-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(67, 24, 255, 0.25);
}

.stats-content {
  flex: 1;
  min-width: 0;
}

.stats-label {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 500;
  color: #A0AEC0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stats-value {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #2D3748;
}

.stats-growth {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 8px;
}

.stats-growth.positive {
  color: #01B574;
  background: rgba(1, 181, 116, 0.1);
}

.stats-growth.negative {
  color: #E53E3E;
  background: rgba(229, 62, 62, 0.1);
}
</style>
