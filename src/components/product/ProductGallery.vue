<script setup>
import { ref, computed } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  title: {
    type: String,
    default: '',
  },
  isNew: {
    type: Boolean,
    default: false,
  },
  discountPercentage: {
    type: Number,
    default: 0,
  },
})

const currentImageIndex = ref(0)

const currentImage = computed(() => props.images[currentImageIndex.value] || '')

const goPrev = () => {
  if (!props.images.length) return
  currentImageIndex.value =
    (currentImageIndex.value - 1 + props.images.length) % props.images.length
}

const goNext = () => {
  if (!props.images.length) return
  currentImageIndex.value = (currentImageIndex.value + 1) % props.images.length
}
</script>

<template>
  <div class="gallery">
    <div class="main-image-wrapper">
      <div class="badge-stack">
        <span v-if="isNew" class="badge badge-new">New</span>
        <span v-if="discountPercentage > 0" class="badge badge-discount">
          -{{ discountPercentage.toFixed(2) }}%
        </span>
      </div>

      <img :src="currentImage" :alt="title" class="main-image" />

      <button class="nav-arrow prev" aria-label="Previous image" @click="goPrev">
        <ArrowLeft class="w-5 h-5" />
      </button>
      <button class="nav-arrow next" aria-label="Next image" @click="goNext">
        <ArrowRight class="w-5 h-5" />
      </button>
    </div>

    <div class="thumbnail-list">
      <button
        v-for="(img, idx) in images"
        :key="idx"
        class="thumbnail"
        :class="{ 'thumbnail-active': idx === currentImageIndex }"
        @click="currentImageIndex = idx"
      >
        <img :src="img" :alt="`${title} ${idx + 1}`" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.gallery {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.main-image-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--neutral-02);
}

.main-image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;
}

.badge-stack {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 2;
}

.badge {
  padding: 4px 12px;
  border-radius: 6px;
  font-size: var(--font-size-body-7);
  font-weight: var(--font-weight-semibold);
  color: #fff;
  width: fit-content;
}

.badge-new {
  background-color: var(--neutral-06);
}

.badge-discount {
  background-color: #38a169;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.85);
  color: var(--neutral-06);
  cursor: pointer;
  z-index: 2;
}

.nav-arrow:hover {
  background-color: #fff;
}

.nav-arrow.prev {
  left: 16px;
}

.nav-arrow.next {
  right: 16px;
}

.thumbnail-list {
  display: flex;
  gap: 12px;
}

.thumbnail {
  padding: 0;
  width: 80px;
  height: 100px;
  border-radius: 8px;
  border: 2px solid transparent;
  overflow: hidden;
  cursor: pointer;
  background: none;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumbnail-active {
  border-color: var(--neutral-06);
}
</style>
