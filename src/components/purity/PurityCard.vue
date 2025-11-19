<template>
  <div class="purity-card" :class="variant">
    <div v-if="$slots.header || title" class="purity-card-header">
      <slot name="header">
        <h3 class="card-title">{{ title }}</h3>
        <p v-if="subtitle" class="card-subtitle">{{ subtitle }}</p>
      </slot>
    </div>
    <div class="purity-card-body">
      <slot></slot>
    </div>
    <div v-if="$slots.footer" class="purity-card-footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PurityCard',
  props: {
    title: {
      type: String,
      default: ''
    },
    subtitle: {
      type: String,
      default: ''
    },
    variant: {
      type: String,
      default: 'default',
      validator: (value) => ['default', 'gradient', 'transparent'].includes(value)
    }
  }
};
</script>

<style scoped>
.purity-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(233, 237, 247, 0.5);
  overflow: hidden;
  transition: all 0.3s ease;
}

.purity-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.purity-card.gradient {
  background: linear-gradient(135deg, #4318FF 0%, #6B46C1 100%);
  color: white;
}

.purity-card.gradient .card-title,
.purity-card.gradient .card-subtitle {
  color: white;
}

.purity-card.transparent {
  background: transparent;
  box-shadow: none;
  border: none;
}

.purity-card-header {
  padding: 24px 24px 16px;
}

.card-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #2D3748;
}

.card-subtitle {
  margin: 4px 0 0;
  font-size: 14px;
  color: #A0AEC0;
  font-weight: 500;
}

.purity-card-body {
  padding: 0 24px 24px;
}

.purity-card-footer {
  padding: 16px 24px;
  border-top: 1px solid #E9EDF7;
}
</style>
