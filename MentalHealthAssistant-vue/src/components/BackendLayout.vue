<script setup>
import { ref } from 'vue'
import Sidbar from './Sidbar.vue'
import Navbar from './Navbar.vue'


const count = ref(0)
</script>

<template>
    <div class="backend-layout">
        <el-container>
            <Sidbar />
            <el-container>
                <el-header>
                    <Navbar />
                </el-header>
                <el-main>
                    <router-view />
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>
<style scoped lang="scss">
.backend-layout {
    height: 100vh;
}
</style>
