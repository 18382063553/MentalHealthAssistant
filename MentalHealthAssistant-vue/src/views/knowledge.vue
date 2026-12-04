<script setup>
import { ref } from 'vue'
import PageHead from '../components/PageHead.vue'
import TableSearch from '../components/TableSearch.vue'

const title = ref('知识文章')

const formItem = [
    {
        comp: 'input',
        prop: 'title',
        label: '文章标题',
        placeholder: '请输入文章标题'
    }, {
        comp: 'select',
        prop: 'categoryId',
        label: '分类',
        options: [{ label: '心理健康基础', value: '1', }, { label: '情绪管理', value: '2' }],
        placeholder: '请选择分类'
    }
]

const handleSearch = (data) => {
    console.log(data)
}
</script>
<template>
    <div>
        <PageHead :title="title">
            <template #buttons>
                <el-button type="primary">新增</el-button>
                <el-button type="primary">编辑</el-button>
            </template>
        </PageHead>
        <TableSearch :formItem="formItem" @search="handleSearch" />
    </div>
</template>