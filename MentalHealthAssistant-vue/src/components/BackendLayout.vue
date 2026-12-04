<script setup>
import { ref } from 'vue'
import Sidbar from './Sidbar.vue'
import Navbar from './Navbar.vue'


const count = ref(0)
</script>

<template>
    <div class="backend-layout">
        <el-container class="main-container">
            <Sidbar />
            <el-container>
                <el-header>
                    <Navbar />
                </el-header>
                <el-main class="main-content">
                    <router-view class="content-container" />
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>
<style scoped lang="scss">
.backend-layout {
    height: 100vh;
    .el-header{
        height: 71px !important;
    }
    .main-container {
        height: 100%;

        .content-container {
            padding: 20px;
            background-color: #fff;
            min-height: calc(100% - 71px);
        }
    }
}
</style>
