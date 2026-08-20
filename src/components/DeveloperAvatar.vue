<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';

const avatar = ref<HTMLElement | null>(null);
const leftArm = ref<HTMLElement | null>(null);
const rightArm = ref<HTMLElement | null>(null);

onMounted(() => {
  // Breathing animation
  if (avatar.value) {
    gsap.to(avatar.value, {
      y: -5,
      duration: 2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }
  
  // Arm typing animation
  if (leftArm.value) {
    gsap.to(leftArm.value, {
      rotation: 5,
      duration: 0.3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      repeatDelay: 0.5,
    });
  }
  
  if (rightArm.value) {
    gsap.to(rightArm.value, {
      rotation: -5,
      duration: 0.3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      repeatDelay: 0.7,
    });
  }
});
</script>

<template>
  <div ref="avatar" class="character">
    <!-- Chair -->
    <div class="chair">
      <div class="chair-back"></div>
      <div class="chair-seat"></div>
      <div class="chair-base"></div>
      <div class="chair-wheel wheel-1"></div>
      <div class="chair-wheel wheel-2"></div>
      <div class="chair-wheel wheel-3"></div>
    </div>
    
    <!-- Body -->
    <div class="body">
      <!-- Torso -->
      <div class="torso">
        <div class="shirt">
          <div class="shirt-collar"></div>
          <div class="shirt-design">
            <span class="design-text">DEV</span>
          </div>
        </div>
      </div>
      
      <!-- Left Arm with One Piece tattoo -->
      <div ref="leftArm" class="arm arm-left">
        <div class="arm-upper"></div>
        <div class="arm-lower">
          <div class="tattoo tattoo-onepiece">
            <div class="tattoo-going-merry">
              <div class="ship-body"></div>
              <div class="ship-sail"></div>
              <div class="ship-ram"></div>
            </div>
          </div>
        </div>
        <div class="hand hand-left"></div>
      </div>
      
      <!-- Right Arm with Dragon Ball tattoo -->
      <div ref="rightArm" class="arm arm-right">
        <div class="arm-upper"></div>
        <div class="arm-lower">
          <div class="tattoo tattoo-dragonball">
            <div class="dragonball">
              <div class="db-star star-1"></div>
              <div class="db-star star-2"></div>
              <div class="db-star star-3"></div>
              <div class="db-star star-4"></div>
            </div>
          </div>
        </div>
        <div class="hand hand-right">
          <div class="tattoo-horde">
            <div class="horde-symbol"></div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Head -->
    <div class="head">
      <div class="hair">
        <div class="hair-strand strand-1"></div>
        <div class="hair-strand strand-2"></div>
        <div class="hair-strand strand-3"></div>
      </div>
      <div class="face">
        <div class="eyes">
          <div class="eye eye-left">
            <div class="pupil"></div>
          </div>
          <div class="eye eye-right">
            <div class="pupil"></div>
          </div>
        </div>
        <div class="nose"></div>
        <div class="mouth"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.character {
  position: relative;
  width: 200px;
  height: 280px;
}

/* Chair styles */
.chair {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
}

.chair-back {
  width: 80px;
  height: 60px;
  background: linear-gradient(180deg, #1a1a2e 0%, #0d1117 100%);
  border-radius: 10px 10px 5px 5px;
  position: absolute;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  border: 2px solid #27272a;
}

.chair-seat {
  width: 90px;
  height: 20px;
  background: linear-gradient(180deg, #27272a 0%, #1a1a2e 100%);
  border-radius: 5px;
  position: absolute;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);
}

.chair-base {
  width: 10px;
  height: 30px;
  background: #3f3f46;
  position: absolute;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
}

.chair-wheel {
  width: 15px;
  height: 15px;
  background: #52525b;
  border-radius: 50%;
  position: absolute;
  bottom: 15px;
}

.wheel-1 { left: 35px; }
.wheel-2 { left: 85px; }
.wheel-3 { left: 60px; bottom: 10px; }

/* Body styles */
.body {
  position: absolute;
  bottom: 75px;
  left: 50%;
  transform: translateX(-50%);
}

.torso {
  width: 70px;
  height: 80px;
  background: linear-gradient(180deg, #6366f1 0%, #4f46e5 100%);
  border-radius: 15px 15px 10px 10px;
  position: relative;
  z-index: 2;
}

.shirt {
  width: 100%;
  height: 100%;
  position: relative;
}

.shirt-collar {
  width: 30px;
  height: 15px;
  background: #4338ca;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 0 0 10px 10px;
}

.shirt-design {
  position: absolute;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'Monaco', monospace;
  font-size: 0.7rem;
  font-weight: bold;
  color: rgba(255, 255, 255, 0.8);
}

/* Arms */
.arm {
  position: absolute;
  top: 10px;
}

.arm-left {
  left: -35px;
  transform-origin: right center;
}

.arm-right {
  right: -35px;
  transform-origin: left center;
}

.arm-upper {
  width: 20px;
  height: 40px;
  background: linear-gradient(180deg, #6366f1 0%, #4f46e5 100%);
  border-radius: 10px;
}

.arm-lower {
  width: 18px;
  height: 45px;
  background: linear-gradient(180deg, #f5d0a9 0%, #e8b88a 100%);
  border-radius: 8px;
  position: relative;
  margin-top: -5px;
}

.hand {
  width: 22px;
  height: 22px;
  background: linear-gradient(180deg, #f5d0a9 0%, #e8b88a 100%);
  border-radius: 50%;
  position: absolute;
  bottom: -8px;
}

.hand-left {
  left: -2px;
}

.hand-right {
  right: -2px;
}

/* Tattoos */
.tattoo {
  position: absolute;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 16px;
  height: 30px;
}

/* One Piece Going Merry tattoo */
.tattoo-onepiece {
  opacity: 0.85;
}

.tattoo-going-merry {
  position: relative;
  width: 100%;
  height: 100%;
}

.ship-body {
  width: 14px;
  height: 12px;
  background: #8b4513;
  border-radius: 0 0 7px 7px;
  position: absolute;
  bottom: 2px;
  left: 1px;
}

.ship-sail {
  width: 10px;
  height: 14px;
  background: #fff;
  border-radius: 5px 5px 0 0;
  position: absolute;
  top: 2px;
  left: 3px;
  clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
}

.ship-ram {
  width: 6px;
  height: 6px;
  background: #d4a574;
  border-radius: 50%;
  position: absolute;
  bottom: 8px;
  left: -2px;
}

/* Dragon Ball tattoo */
.tattoo-dragonball {
  opacity: 0.85;
}

.dragonball {
  width: 14px;
  height: 14px;
  background: linear-gradient(135deg, #ff6b00 0%, #ffaa00 100%);
  border-radius: 50%;
  position: relative;
  margin: 8px auto;
  box-shadow: 0 0 5px rgba(255, 107, 0, 0.5);
}

.db-star {
  width: 3px;
  height: 3px;
  background: #ff0000;
  border-radius: 50%;
  position: absolute;
}

.star-1 { top: 2px; left: 5px; }
.star-2 { top: 5px; left: 8px; }
.star-3 { top: 8px; left: 4px; }
.star-4 { top: 6px; left: 2px; }

/* Horde symbol on hand */
.tattoo-horde {
  position: absolute;
  top: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 18px;
}

.horde-symbol {
  width: 16px;
  height: 16px;
  position: relative;
}

.horde-symbol::before {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  background: #cc0000;
  clip-path: polygon(
    50% 0%, 
    65% 25%, 
    100% 25%, 
    75% 50%, 
    85% 80%, 
    50% 65%, 
    15% 80%, 
    25% 50%, 
    0% 25%, 
    35% 25%
  );
  top: 1px;
  left: 1px;
  filter: drop-shadow(0 0 2px rgba(204, 0, 0, 0.6));
}

/* Head styles */
.head {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}

.face {
  width: 60px;
  height: 65px;
  background: linear-gradient(180deg, #f5d0a9 0%, #e8b88a 100%);
  border-radius: 30px 30px 25px 25px;
  position: relative;
}

/* Hair - Black and spiky */
.hair {
  position: absolute;
  top: -8px;
  left: -5px;
  width: 70px;
  height: 35px;
  background: #1a1a1a;
  border-radius: 35px 35px 0 0;
  z-index: 1;
}

.hair-strand {
  position: absolute;
  background: #1a1a1a;
}

.strand-1 {
  width: 15px;
  height: 20px;
  top: 5px;
  left: 5px;
  border-radius: 50% 50% 0 0;
  transform: rotate(-20deg);
}

.strand-2 {
  width: 12px;
  height: 18px;
  top: 2px;
  left: 25px;
  border-radius: 50% 50% 0 0;
  transform: rotate(5deg);
}

.strand-3 {
  width: 14px;
  height: 16px;
  top: 5px;
  right: 8px;
  border-radius: 50% 50% 0 0;
  transform: rotate(25deg);
}

/* Eyes - Blue */
.eyes {
  position: absolute;
  top: 22px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
}

.eye {
  width: 12px;
  height: 14px;
  background: #fff;
  border-radius: 50%;
  position: relative;
  border: 1px solid #ccc;
}

.pupil {
  width: 7px;
  height: 7px;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: lookAround 4s ease-in-out infinite;
}

.pupil::after {
  content: '';
  width: 2px;
  height: 2px;
  background: #000;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
}

@keyframes lookAround {
  0%, 100% { transform: translate(-50%, -50%); }
  25% { transform: translate(-30%, -50%); }
  75% { transform: translate(-70%, -50%); }
}

.nose {
  width: 6px;
  height: 8px;
  background: #e8b88a;
  border-radius: 50%;
  position: absolute;
  top: 35px;
  left: 50%;
  transform: translateX(-50%);
}

.mouth {
  width: 15px;
  height: 6px;
  border-bottom: 2px solid #c9876a;
  border-radius: 0 0 10px 10px;
  position: absolute;
  top: 45px;
  left: 50%;
  transform: translateX(-50%);
}

/* Responsive */
@media (max-width: 900px) {
  .character {
    transform: scale(0.8);
  }
}
</style>
