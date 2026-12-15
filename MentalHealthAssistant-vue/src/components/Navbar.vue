<script setup>
import { ref } from 'vue'
import { useAdminStore } from '@/stores/admin'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { logout } from '@/api/admin'

const router = useRouter()
const route = useRoute()
const userName = JSON.parse(localStorage.getItem('userInfo'))?.nickname || '用户'


const handleCommand = (command) => {
    if (command === 'logout') {
        // 退出登录逻辑
        ElMessageBox.confirm('确定退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            logout().then(() => {
                // ElMessage.success('退出登录成功')
                localStorage.removeItem("token");
                localStorage.removeItem("userInfo");
                // window.location.href = "/auth/login";
                router.push({ name: 'Login' })
            })
        }).catch(() => {
            ElMessage({
                type: 'info',
                message: '已取消退出登录'
            })
        })
    }
    console.log(command)
}

const handleCollapse = () => {
    // 折叠侧边栏逻辑
    useAdminStore().toggleCollapse()
}
</script>
<template>
    <div class="navbar">
        <div class="flex-box">
            <el-button @click="handleCollapse">
                <el-icon>
                    <Expand />
                </el-icon>
            </el-button>
            <p class="page-title">{{ route.meta.title }}</p>
        </div>
        <div class="flex-box">
            <el-dropdown @command="handleCommand">
                <div class="flex-box">
                    <el-avatar :size="40" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
                    <p class="user-name">{{ userName }}</p>
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                </div>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>

            </el-dropdown>
        </div>

    </div>
</template>
<style scoped lang="scss">
.navbar {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
    background: white;
    box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
    border-bottom: 1px solid #e5e7eb;

    .flex-box {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .page-title {
        margin-left: 20px;
        font-size: 26px;
        font-weight: bold;
        color: #1f2937;
    }

    .user-name {
        margin-left: 10px;
        font-size: 16px;
        color: #1f2937;
    }
}
</style>
