<template>
    <div class="view">
        <all-works-show></all-works-show>
    </div>
</template>
   
<script>
import AllWorksShow from '@/components/WorksPage/AllWorksShow.vue'
export default {
  name: 'MuseumIndex',
  components: { AllWorksShow },
}
</script>
   
<style scoped>
.view{
    width: 100%;
    height: 92vh;
    margin: 0;
    padding: 0;
}
</style>