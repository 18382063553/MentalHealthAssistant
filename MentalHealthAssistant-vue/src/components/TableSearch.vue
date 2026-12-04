<script setup>
import { ref, reactive, computed, } from 'vue'

const props = defineProps({ formItem: { type: Array, default: () => [] } })
const emit = defineEmits(['search'])

const formItemAttrs = computed(() => {
    const { formItem } = props
    formItem.map(item => {
        item.col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 4 }
    })
    return formItem
})


const formData = reactive({})
const ruleFormRef = ref(null)
const handleSearch = () => {
    emit('search', formData)
}
const handleReset = (formRef) => {
    if (!formRef) return
    formRef.resetFields()
    handleSearch()
}
const isComp = (comp) => {
    return {
        input: 'el-input',
        select: 'el-select'
    }[comp]
}
</script>
<template>
    <!-- :model="searchForm" :inline="true" class="demo-form-inline" -->
    <el-form :model="formData" ref="ruleFormRef">
        <el-row :gutter="24">
            <template v-for="item in formItemAttrs" :key="item.prop">
                <el-col v-bind="item.col">
                    <el-form-item :prop="item.prop" :label="item.label">
                        <component v-model="formData[item.prop]" :is="isComp(item.comp)"
                            :placeholder="item.placeholder">
                            <template v-if="item.comp === 'select'">
                                <el-option label="全部" value="all" />
                                <el-option v-for="option in item.options" :key="option.value" :label="option.label"
                                    :value="option.value" />
                            </template>
                        </component>
                    </el-form-item>
                </el-col>
            </template>
        </el-row>
        <el-row>
            <el-button @click="handleSearch" type="primary">查询</el-button>
            <el-button @click="handleReset(ruleFormRef)">重置</el-button>
        </el-row>
    </el-form>
</template>
