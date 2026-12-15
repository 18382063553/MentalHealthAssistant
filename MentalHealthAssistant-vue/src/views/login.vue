<script setup>
import { ref, reactive } from 'vue'
import { login } from '@/api/admin'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

const ruleFormRef = ref(null)

const formData = reactive({
    username: '',
    password: ''
})

const rules = reactive({
    username: [{ required: true, message: '请输入用户名或邮箱', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
})

// 登录
const submitForm = (formEl) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            console.log('submit!')
            login(formData).then(res => {
                console.log(res, `登录成功`)
                if (!res.token) {
                    ElMessage.error(res.message || '登录失败,token为空')
                    return
                }
                ElMessage.success('登录成功')
                localStorage.setItem('userInfo', JSON.stringify(res.userInfo))
                localStorage.setItem('token', res.token)
                // 根据用户角色跳转不同页面
                if (res.userInfo.userType == '2') {
                    router.push('/back/dashboard')
                } else {
                    // window.location.href = '/user'
                }
                // window.location.href = '/'
            })
        } else {
            console.log('error submit!')
            return false
        }
    })
}
</script>
<template>
    <div class="container">
        <div class="title">
            <div class="back-home">

                <router-link to="/">
                    <el-icon>
                        <Back />
                    </el-icon>
                    返回首页
                </router-link>
            </div>
            <div class="title-text">
                <h2>登录您的账户</h2>
                <p>请输入您的登录信息</p>
            </div>
        </div>
        <div class="form-container">
            <el-form :model="formData" :rules="rules" ref="ruleFormRef" label-position="top">
                <el-form-item label="用户名或邮箱" prop="username">
                    <el-input v-model="formData.username" placeholder="请输入用户名或邮箱" size="large" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="formData.password" placeholder="请输入密码" type="password" size="large"
                        show-password />
                </el-form-item>

                <el-button type="primary" size="large" @click="submitForm(ruleFormRef)" class="btn">登录账户</el-button>
            </el-form>
            <div class="footer">
                <p>还没有账户？ <router-link to="/auth/register">去注册</router-link></p>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.container {
    width: 384px;

    .title {
        .back-home {
            margin-bottom: 60px;
        }

        .title-text {
            text-align: center;

            h2 {
                font-size: 36px;
                margin-bottom: 10px;
            }

            p {
                font-size: 18px;
                color: #6b7280;
            }
        }
    }

    .form-container {
        margin-top: 30px;

        .btn {
            width: 100%;
            margin-bottom: 40px;
        }

        .footer {
            padding: 30px;
            text-align: center;
        }
    }
}
</style>