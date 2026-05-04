<template>
    <div class="line"></div>
</template>
<script>
export default {
    name:'LineType-1'
}
</script>
<style scoped>
.line { margin: 30px auto 60px auto; width: 80%; height: 1px; background: #efefef; }

@media (min-width: 1024px) {
    .line {
        margin: 36px auto;
        width: calc(100% - 80px);
        max-width: 1200px;
    }
}
</style>
