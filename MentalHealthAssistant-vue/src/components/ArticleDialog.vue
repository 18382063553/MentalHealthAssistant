<script setup>
import { computed } from 'vue'
import { reactive, ref, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile, saveArticle, updateArticle } from '@/api/admin'
import { fileBaseUrl } from '@/config/index.js'
import RichTextEditor from '@/components/RichTextEditor.vue'

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
    },
    article: {
        type: Object,
        default: null
    }
})
const emit = defineEmits(['update:modelValue', 'success'])

watch(() => props.article, (newVal) => {
    if (newVal) {
        nextTick(() => {
            Object.assign(formData, newVal)
            businessId.value = newVal.id
            imgUrl.value = newVal.coverImage ? fileBaseUrl + newVal.coverImage : ''
        })
    }
})

// 通过 computed 实现双向绑定，关闭时自动 emit 回写父组件
const visible = computed({
    get: () => props.modelValue,
    set: (val) => emit('update:modelValue', val)
})

const isEdit = computed(() => !!props.article?.id) // 是否是编辑状态

const formData = reactive({
    title: "",
    content: "",
    coverImage: "",
    categoryId: 1,
    summary: "",
    tags: "",
    id: "",
    tagArray: []
})

const rules = reactive({
    title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }, { max: 200, message: '文章标题最多200个字符', trigger: 'blur' }],
    categoryId: [{ required: true, message: '请选择所属分类', trigger: 'change' }],
    content: [{ required: true, message: '请输入文章内容', trigger: 'blur' }, { max: 10000, message: '文章内容最多1000个字符', trigger: 'blur' }],
})

const commonTags = [
    { label: '情绪管理', value: '情绪管理' },
    { label: '焦虑', value: '焦虑' },
    { label: '抑郁', value: '抑郁' },
    { label: '压力', value: '压力' },
    { label: '睡眠', value: '睡眠' },
    { label: '冥想', value: '冥想' },
    { label: '正念', value: '正念' },
    { label: '放松', value: '放松' },
    { label: '心理健康', value: '心理健康' },
    { label: '自我成长', value: '自我成长' },
    { label: '人际关系', value: '人际关系' },
    { label: '工作压力', value: '工作压力' },
    { label: '学习方法', value: '学习方法' },
    { label: '生活技巧', value: '生活技巧' },
]

const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/')
    const isLt5M = file.size / 1024 / 1024 < 5
    if (!isImage) {
        ElMessage.error('上传图片只能是图片格式!')
        return false
    }
    if (!isLt5M) {
        ElMessage.error('上传图片大小不能超过 5MB!')
        return false
    }
    return true
}

const imgUrl = ref('')
const businessId = ref(null)
const handleUploadRequest = async (file) => {
    console.log(file, 'handleUploadRequest')
    businessId.value = crypto.randomUUID()
    const res = await uploadFile(file.file, { businessId: businessId.value })
    console.log(res, 'handleUploadRequest')
    // 拼接图片地址
    imgUrl.value = fileBaseUrl + res.filePath
    formData.coverImage = res.filePath

}

const handleRemove = () => {
    imgUrl.value = ''
    formData.coverImage = ''
}

const handleContentChange = (val) => {
    formData.content = val.html
}

const editorInstance = ref(null)
const handleEditorCreated = (editor) => {
    console.log(editor, 'handleEditorCreated')
    editorInstance.value = editor
    if (formData.content && editor) {
        nextTick(() => {
            editor.setHtml(formData.content)
        })
    }
}
const btnPreview = ref(false)
const loading = ref(false)
const formRef = ref(null)

const handelSubmit = (formRef) => {
    formRef.validate((valid, fields) => {
        if (valid) {
            loading.value = true
            const submitData = {
                ...formData,
                tags: formData.tagArray.join(',')
            }
            delete submitData.tagArray
            if (isEdit.value) {
                // 编辑文章
                updateArticle(props.article.id, submitData).then((res) => {
                    ElMessage.success('编辑文章成功')
                    visible.value = false
                    loading.value = false
                    emit('success')
                }).catch((err) => {
                    ElMessage.error(err.msg || '编辑文章失败')
                    visible.value = false
                    loading.value = false
                })
            } else {
                // 新增文章
                submitData.id = businessId.value
                saveArticle(submitData).then((res) => {
                    ElMessage.success('创建文章成功')
                    visible.value = false
                    loading.value = false
                    emit('success')
                }).catch((err) => {
                    ElMessage.error(err.msg || '创建文章失败')
                    visible.value = false
                    loading.value = false
                })
            }

        }
        console.log('valid', valid, 'fields', fields, formData)
    })
}

const handelClose = () => {
    emit('update:modelValue', false)
    // 弹窗关闭时统一执行（取消按钮、X按钮、遮罩点击都触发 @close）
    formRef.value?.resetFields()
    businessId.value = null
    formData.tagArray = []
    handleRemove()
}
</script>

<template>
    <el-dialog :title="isEdit ? '编辑文章' : '新增文章'" v-model="visible" width="50%" @close="handelClose">
        <el-form :model="formData" ref="formRef" :rules="rules" :label-width="120">
            <el-form-item label="文章标题" prop="title">
                <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit
                    clearable></el-input>
            </el-form-item>
            <el-form-item label="所属分类" prop="categoryId">
                <el-select v-model="formData.categoryId" placeholder="请选择所属分类" :options="props.categories"></el-select>
            </el-form-item>
            <el-form-item label="文章摘要" prop="summary">
                <el-input type="textarea" v-model="formData.summary" placeholder="请输入文章摘要(可选)" maxlength="1000"
                    show-word-limit :rows="4"></el-input>
            </el-form-item>
            <el-form-item label="标签">
                <el-select v-model="formData.tagArray" placeholder="请选择标签" :options="commonTags" multiple filterable
                    clearable allow-create style="width: 100%;"></el-select>
            </el-form-item>
            <el-form-item label="封面图片">
                <div class="cover-upload">
                    <el-upload class="avatar-uploader" action="#" :before-upload="beforeUpload"
                        :http-request="handleUploadRequest" accept="image/*" :show-file-list="false">
                        <div v-if="!imgUrl" class="cover-placeholder">
                            <p>点击上传封面</p>
                        </div>
                        <div v-else>
                            <img :src="imgUrl" alt="封面图片" class="cover-image">
                        </div>
                    </el-upload>
                    <div v-if="imgUrl">
                        <el-button type="danger" size="small" @click="handleRemove">移除封面</el-button>
                    </div>
                </div>

            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <RichTextEditor v-model="formData.content" placeholder="请输入文章内容，支持富文本格式\n\n可以使用加粗、斜体、列表、标题等格式来丰富文章内容。"
                    :maxCharCount="5000" @change="handleContentChange" @created="handleEditorCreated"
                    min-height="400px" />
            </el-form-item>
        </el-form>
        <div v-if="btnPreview">
            <h3>内容预览</h3>
            <div v-html="formData.content"></div>
        </div>
        <template #footer>
            <el-button @click="btnPreview = !btnPreview">{{ btnPreview ? '关闭预览' : '预览效果' }}</el-button>
            <el-button @click="handelClose">取消</el-button>
            <el-button type="primary" @click="handelSubmit(formRef)" :loading="loading">{{ isEdit ? '更新文章' : '创建文章'
                }}</el-button>
        </template>
    </el-dialog>
</template>
<style scoped lang="scss">
.cover-placeholder {
    width: 200px;
    height: 100px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #8b949e;
    background-color: #f6f8fa;
}

.cover-upload {
    .cover-image {
        width: 200px;
        display: block;
    }
}
</style>
