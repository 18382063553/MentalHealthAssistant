<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
    Document,
    Menu as IconMenu,
    Location,
    Setting,
} from '@element-plus/icons-vue'

import { useAdminStore } from '../stores/admin'

const router = useRouter()

const iconUrl = new URL('@/assets/images/机器人.png', import.meta.url).href

const isCollapse = computed(() => {
    return useAdminStore().isCollapse
})

</script>
<template>
    <el-aside :width="isCollapse ? '64px' : '264px'">
        <el-menu default-active="1" class="menu-style" router :collapse="isCollapse" :collapse-transition="false">
            <div class="brand">
                <el-image :src="iconUrl" alt="logo" :class="{'brand-logo': !isCollapse, 'brand-logo1': isCollapse}" />
                <div v-show="!isCollapse" class="info-card">
                    <h1 class="brand-title">心理健康AI助手</h1>
                    <p class="brand-subtitle">管理后台</p>
                </div>
            </div>
            <el-menu-item :index="item.path" v-for="item in router.options.routes[0].children" :key="item.name">
                <el-icon>
                    <component :is="item.meta.icon" />
                </el-icon>
                <template #title>{{ item.meta.title }}</template>
            </el-menu-item>
        </el-menu>
    </el-aside>
</template>
<style scoped lang="scss">
.sidbar {
    height: 100%;
}

.menu-style {
    height: 100%;

    .brand {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 10px;
        background-color: #fff;
        border-bottom: 1px solid #e5e7eb;

        .brand-logo {
            width: 50px;
            height: 50px;
            margin-right: 10px;
        }
        .brand-logo1 {
            width: 50px;
            height: 50px;
        }

        .info-card {
            .brand-title {
                font-size: 20px;
                font-weight: bold;
                color: #1f2937;
            }

            .brand-subtitle {
                font-size: 14px;
                color: #6b7280;
            }
        }
    }

}
</style>