<template>
    <div class="container">
        <div class="title">
            <div class="title-text">
                <h2>创建你的账户</h2>
                <p>请填写注册信息</p>
            </div>
        </div>
        <div class="form-container">
            <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
                <el-form-item label="用户名或邮箱" prop="username">
                    <el-input v-model="form.username" placeholder="请输入用户名或邮箱" />
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="form.email" placeholder="请输入邮箱" />
                </el-form-item>
                <el-form-item label="昵称">
                    <el-input v-model="form.nickname" placeholder="请输入昵称(可选)" />
                </el-form-item>
                <el-form-item label="手机号">
                    <el-input v-model="form.phone" placeholder="请输入手机号(可选)" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="form.password" placeholder="请输入密码" />
                </el-form-item>
                <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input v-model="form.confirmPassword" placeholder="请再次输入确认密码" />
                </el-form-item>
                <!-- <el-form-item label="性别">
                    <el-radio-group v-model="form.gender">
                        <el-radio value=1>男</el-radio>
                        <el-radio value=2>女</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="用户类型">
                    <el-radio-group v-model="form.userType">
                        <el-radio value=1>前台用户</el-radio>
                        <el-radio value=2>后台用户</el-radio>
                    </el-radio-group>
                </el-form-item> -->
            </el-form>
            <el-button class="btn" @click="submitForm(formRef)" type="primary">创建用户</el-button>
            <p style="text-align: center;margin-top: 30px;">已有账号？<router-link to="/auth/login">去登录</router-link></p>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { ElMessage } from "element-plus";
import { loginRegister } from "../api/frontend";


const router = useRouter();


const formRef = ref(null);
const form = reactive({
    username: "",
    email: "",
    nickname: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: 1,//1:男 2:女
    userType: 1,//1:前台用户 2:后台用户
});

const rules = reactive({
    username: [{ required: true, message: "请输入用户名或邮箱", trigger: "blur" },],
    email: [{ required: true, message: "请输入邮箱", trigger: "blur" },],
    password: [{ required: true, message: "请输入密码", trigger: "blur" },],
    confirmPassword: [{ required: true, message: "请输入确认密码", trigger: "blur" },],
    // gender: [{ required: true, message: "请选择性别", trigger: "change" },],
    // userType: [{ required: true, message: "请选择用户类型", trigger: "change" },],
});


const submitForm = async (formRef: any) => {
    if (form.password !== form.confirmPassword) {
        ElMessage.error("两次输入密码不一致");
        return;
    }
    if (form.phone) {
        form.phone = form.phone.replace(/\D/g, '');
    }
    await formRef.validate((valid: any) => {
        console.log(form, 'form');
        if (valid) {
            loginRegister(form).then((res: any) => {
                ElMessage.success("注册成功");
                router.push({ name: "Login" });
            }).catch((err: any) => {
                ElMessage.error(err.message);
            })
        } else {
            console.log("表单验证失败");
        }
    });
}

</script>
<style lang="scss" scoped>
.container {
    width: 384px;

    .flex-box {
        display: flex;
        align-items: center;
    }

    .title {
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
            margin-top: 40px;
            width: 100%;
        }

        .footer {
            padding: 30px;
            text-align: center;
        }
    }
}
</style>