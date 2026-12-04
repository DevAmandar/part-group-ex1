<script setup>
import { ref } from 'vue'
import { Star, ChevronRight, RotateCcw, Truck, ShieldCheck } from 'lucide-vue-next'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const activeTab = ref('additional-info')
</script>

<template>
  <div class="tabs-section">
    <div class="tab-bar">
      <button
        class="tab"
        :class="{ 'tab-active': activeTab === 'additional-info' }"
        @click="activeTab = 'additional-info'"
      >
        Additional info
      </button>
      <button
        class="tab"
        :class="{ 'tab-active': activeTab === 'questions' }"
        @click="activeTab = 'questions'"
      >
        Questions
      </button>
      <button
        class="tab"
        :class="{ 'tab-active': activeTab === 'reviews' }"
        @click="activeTab = 'reviews'"
      >
        Reviews
      </button>
    </div>

    <div v-if="activeTab === 'additional-info'" class="tab-content">
      <div class="info-grid">
        <div class="info-item">
          <ShieldCheck class="w-5 h-5 info-icon" />
          <div>
            <p class="info-label">Warranty</p>
            <p class="info-value">{{ product.warrantyInformation }}</p>
          </div>
        </div>
        <div class="info-item">
          <Truck class="w-5 h-5 info-icon" />
          <div>
            <p class="info-label">Shipping</p>
            <p class="info-value">{{ product.shippingInformation }}</p>
          </div>
        </div>
        <div class="info-item">
          <RotateCcw class="w-5 h-5 info-icon" />
          <div>
            <p class="info-label">Return policy</p>
            <p class="info-value">{{ product.returnPolicy }}</p>
          </div>
        </div>
        <div class="info-item">
          <ChevronRight class="w-5 h-5 info-icon" />
          <div>
            <p class="info-label">Availability</p>
            <p class="info-value">{{ product.availabilityStatus }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="activeTab === 'questions'" class="tab-content">
      <p class="tab-placeholder">No questions yet. Be the first to ask about this product.</p>
    </div>

    <div v-else class="tab-content">
      <div v-for="(review, idx) in product.reviews" :key="idx" class="review">
        <div class="review-header">
          <span class="review-author">{{ review.reviewerName }}</span>
          <div class="stars">
            <Star
              v-for="i in 5"
              :key="i"
              class="star star-sm"
              :class="{ 'star-filled': i <= review.rating }"
            />
          </div>
        </div>
        <p class="review-comment">{{ review.comment }}</p>
        <span class="review-date">{{ new Date(review.date).toLocaleDateString() }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tabs-section {
  margin-top: 56px;
}

.tab-bar {
  display: flex;
  gap: 28px;
  border-bottom: 1px solid var(--neutral-03);
}

.tab {
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  padding: 12px 0;
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-medium);
  color: var(--neutral-04);
  cursor: pointer;
}

.tab-active {
  color: var(--neutral-06);
  border-bottom-color: var(--neutral-06);
}

.tab-content {
  padding: 24px 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.info-icon {
  color: var(--neutral-05);
  flex-shrink: 0;
}

.info-label {
  font-size: var(--font-size-body-7);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--neutral-04);
  margin: 0 0 4px;
}

.info-value {
  font-size: var(--font-size-body-6);
  color: var(--neutral-06);
  margin: 0;
}

.tab-placeholder {
  color: var(--neutral-04);
  font-size: var(--font-size-body-5);
}

.review {
  padding: 16px 0;
  border-bottom: 1px solid var(--neutral-02);
}

.review-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.review-author {
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-semibold);
  color: var(--neutral-06);
}

.review-comment {
  font-size: var(--font-size-body-6);
  color: var(--neutral-05);
  line-height: 1.6;
  margin: 0 0 8px;
}

.review-date {
  font-size: var(--font-size-body-7);
  color: var(--neutral-04);
}

.stars {
  display: inline-flex;
  gap: 2px;
}

.star {
  width: 18px;
  height: 18px;
  fill: var(--neutral-03);
  color: var(--neutral-03);
}

.star-sm {
  width: 14px;
  height: 14px;
}

.star-filled {
  fill: #f5b301;
  color: #f5b301;
}
</style>
