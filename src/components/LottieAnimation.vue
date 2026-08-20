<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import lottie, { type AnimationItem } from 'lottie-web';

interface Props {
  animationData: any;
  loop?: boolean;
  autoplay?: boolean;
  speed?: number;
}

const props = withDefaults(defineProps<Props>(), {
  loop: true,
  autoplay: true,
  speed: 1,
});

const container = ref<HTMLElement | null>(null);
let animationInstance: AnimationItem | null = null;

onMounted(() => {
  if (container.value && props.animationData) {
    animationInstance = lottie.loadAnimation({
      container: container.value,
      renderer: 'svg',
      loop: props.loop,
      autoplay: props.autoplay,
      animationData: props.animationData,
    });

    animationInstance.setSpeed(props.speed);
  }
});

onUnmounted(() => {
  if (animationInstance) {
    animationInstance.destroy();
  }
});

const play = () => animationInstance?.play();
const pause = () => animationInstance?.pause();
const setSpeed = (speed: number) => animationInstance?.setSpeed(speed);

defineExpose({ play, pause, setSpeed });
</script>

<template>
  <div ref="container" class="lottie-container"></div>
</template>

<style scoped>
.lottie-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
