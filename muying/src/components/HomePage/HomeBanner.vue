<template>
  <div>
    <transition-group name="animate__animated animate__bounce animate__delay-1s animate__slow"
                      appear
                      enter-active-class="animate__fadeInLeft">
      <div class="person"
           key="0">
        <img src="http://cdn.muying.online/photo/homeView/pattern/ren.jpg"
             width="400">
      </div>
      <div class="personshadow"
           key="1">
        <img src="http://cdn.muying.online/photo/homeView/pattern/ren_back.jpg"
             width="600">
      </div>
    </transition-group>
    <transition-group name="animate__animated animate__bounce animate__delay-1s animate__slow"
                      appear
                      enter-active-class="animate__fadeInRight">
      <div class="flower"
           key="2">
        <img src="http://cdn.muying.online/photo/homeView/pattern/ren2.jpg"
             width="400">

      </div>
      <div class="flowershadow"
           key="3">
        <img src="http://cdn.muying.online/photo/homeView/pattern/ren2_back.jpg"
             width="600">

      </div>
    </transition-group>
    <div class="round01">
      <img src="http://cdn.muying.online/photo/homeView/icon/round1.png"
           width="35">
    </div>
    <div class="round02">
      <img src="http://cdn.muying.online/photo/homeView/icon/round2.png"
           width="35">
    </div>
    <div class="round03">
      <img src="http://cdn.muying.online/photo/homeView/icon/round3.png"
           width="35">
    </div>

    <transition name="animate__animated animate__bounce animate__slow"
                appear
                enter-active-class="animate__fadeIn">
      <div class="character">
        <div class="ch1">幕影</div>
        <!-- <div class="ch2">网站简介</div> -->
      </div>
    </transition>

  </div>
</template>

<script>
import 'animate.css'
export default {
  name: 'HomeBanner',
  data() {
    return {}
  },
}
</script>
<style scoped>
.person {
  position: absolute;
  z-index: 2;
  left: -5%;
  bottom: 0;
}

.personshadow {
  position: absolute;
  z-index: 1;
  left: -2%;
  bottom: 0vh;
}

.flower {
  position: absolute;
  z-index: 2;
  right: -5%;
  top: 0vh;
  transform: scale(1);
}

.flowershadow {
  position: absolute;
  z-index: 1;
  right: -2%;
  top: 0vh;
  transform: scale(1);
}

.round01 {
  position: absolute;
  right: 5vw;
  bottom: 4vh;
}

.round02 {
  position: absolute;
  right: 10vw;
  bottom: 4vh;
}

.round03 {
  position: absolute;
  right: 15vw;
  bottom: 4vh;
}

.character {
  font-family: 'Songti SC';
  color: #8e3e1d;
}

.animate__fadeIn {
  --animate-duration: 2s;
  --animate-delay: 0.5s;
}

.ch1 {
  position: absolute;
  top: 35vh;
  left: 45vw;
  font-size: 70px;
  z-index: 2;
  user-select: none;
}

.ch2 {
  position: absolute;
  width: 36%;
  height: 30%;
  background-color: aliceblue;
  top: 45vh;
  left: 32%;
  font-size: 40px;
  z-index: 2;
  user-select: none;
}
</style>