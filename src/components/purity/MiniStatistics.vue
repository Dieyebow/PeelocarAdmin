<template>
  <div class="purity-mini-stats">
    <div class="mini-stats-icon" :style="{ background: iconBg }">
      <v-icon :icon="icon" color="white" size="20"></v-icon>
    </div>
    <div class="mini-stats-content">
      <p class="mini-stats-label">{{ label }}</p>
      <h4 class="mini-stats-value">{{ value }}</h4>
    </div>
    <v-icon v-if="showArrow" icon="mdi-chevron-right" size="20" color="#A0AEC0"></v-icon>
  </div>
</template>

<script>
export default {
  name: 'MiniStatistics',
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
    showArrow: {
      type: Boolean,
      default: false
    }
  }
};
</script>

<style scoped>
.purity-mini-stats {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: all 0.3s ease;
  cursor: pointer;
  border: 1px solid rgba(233, 237, 247, 0.5);
}

.purity-mini-stats:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.mini-stats-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(67, 24, 255, 0.2);
}

.mini-stats-content {
  flex: 1;
  min-width: 0;
}

.mini-stats-label {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 500;
  color: #A0AEC0;
}

.mini-stats-value {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #2D3748;
}
</style>
