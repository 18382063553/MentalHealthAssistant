<script setup>
import { ref, onMounted, reactive } from 'vue'
import PageHead from '../components/PageHead.vue'
import TableSearch from '../components/TableSearch.vue'
import ArticleDialog from '../components/ArticleDialog.vue'
import { categoryTree, articlePage, getArticleDetail, changeArticleStatus, deleteArticle } from '@/api/admin'
import { ElMessageBox, ElMessage } from 'element-plus'


const categoryMap = reactive({})
// 分类选项
const categories = ref([])

onMounted(async () => {
    const res = await categoryTree()

    categories.value = res.map(item => {
        categoryMap[item.id] = item.categoryName
        return ({ label: item.categoryName, value: item.id })
    }) || []
    formItem[1].options = categories.value

    handleSearch()
})

const title = ref('知识文章')
const formItem = [
    { comp: 'input', prop: 'title', label: '文章标题', placeholder: '请输入文章标题' },
    { comp: 'select', prop: 'categoryId', label: '分类', placeholder: '请选择分类' },
    {
        comp: 'select', prop: 'status', label: '状态', placeholder: '请选择状态',
        options: [
            { label: '草稿', value: '0' },
            { label: '已发布', value: '1' },
            { label: '已下线', value: '2' },
        ]
    },
]

// 分页参数
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0
})

const handleSearch = async (data) => {
    const params = {
        ...data,
        ...pagination,
    }
    const res = await articlePage(params)
    tableData.value = res.records || []
    pagination.total = res.total || 0
}
const tableData = ref([])

const handleSize = (val) => {
    pagination.size = val
    handleSearch()
}
const handleCurrent = (val) => {
    pagination.currentPage = val
    handleSearch()
}

const dialogVisible = ref(false)
const currentArticle = ref(null)

const handelEdit = async (row) => {
    console.log(row)
    if (!row.id) {
        currentArticle.value = null
        dialogVisible.value = true
    } else {
        const res = await getArticleDetail({ id: row.id })
        currentArticle.value = res
        dialogVisible.value = true
    }
}

// 发布文章
const handlePublish = async (row) => {
    console.log(row)
    ElMessageBox.confirm(`确认发布文章${row.title}？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info',
    }).then(async () => {
        await changeArticleStatus(row.id, { status: 1 }).then((res) => {
            ElMessage.success('发布成功')
            handleSearch()
        }).catch((err) => {
            ElMessage.error(err.msg || '发布失败')
        })
    })
}
// 下线文章
const handleOffline = async (row) => {
    console.log(row)
    ElMessageBox.confirm(`确认下线文章${row.title}？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(async () => {
        await changeArticleStatus(row.id, { status: 2 }).then((res) => {
            ElMessage.success('下线成功')
            handleSearch()
        }).catch((err) => {
            ElMessage.error(err.msg || '下线失败')
        })
    })
}
// 删除文章
const handleDelete = (row) => {
    console.log(row)
    ElMessageBox.confirm(`确认删除文章${row.title}？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'danger',
    }).then(() => {
        deleteArticle(row.id).then((res) => {
            ElMessage.success('删除成功')
            handleSearch()
        }).catch((err) => {
            ElMessage.error(err.msg || '删除失败')
        })
    })
}
</script>
<template>
    <div>
        <PageHead :title="title">
            <template #buttons>
                <el-button type="primary" @click="handelEdit({})">新增</el-button>
            </template>
        </PageHead>
        <TableSearch :formItem="formItem" @search="handleSearch" />
        <el-table :data="tableData" style="width: 100%; margin-top: 20px;" max-height="700">
            <el-table-column label="文章标题" minWidth="200" fixed>
                <template #default="scope">
                    <div class="title">
                        <el-icon>
                            <Timer />
                        </el-icon>
                        {{ scope.row.title }}
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="分类" minWidth="200">
                <template #default="scope">
                    <div class="title">
                        <el-icon>
                            <Timer />
                        </el-icon>
                        {{ categoryMap[scope.row.categoryId] }}
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="authorName" label="作者" width="120" />
            <el-table-column prop="readCount" label="阅读量" width="120" />
            <el-table-column prop="status" label="发布状态" width="160">
                <template #default="scope">
                    <div class="title">
                        {{ scope.row.status == '0' ? '草稿' : scope.row.status == '1' ? '已发布' : '已下线' }}
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="publishedAt" label="发布时间" width="160" />
            <el-table-column label="操作" minWidth="200" fixed="right">
                <template #default="scope">
                    <div class="title">
                        <el-button text type="primary" @click="handelEdit(scope.row)">编辑</el-button>
                        <el-button v-if="scope.row.status == '0' || scope.row.status == '2'" text type="success"
                            @click="handlePublish(scope.row)">发布</el-button>
                        <el-button v-else text type="warning" @click="handleOffline(scope.row)">下线</el-button>
                        <el-button text type="danger" @click="handleDelete(scope.row)">删除</el-button>
                    </div>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination style="margin-top: 20px;" layout="total, sizes, prev, pager, next, jumper"
            :total="pagination.total" :page-size.sync="pagination.size" @size-change="handleSize"
            @current-change="handleCurrent" />

        <ArticleDialog ref="articleDialogRef" v-model="dialogVisible" :categories="categories" :article="currentArticle"
            @success="handleSearch" />
    </div>
</template>
<style scoped lang="scss">
.title {
    display: flex;
    align-items: center;
}
</style>
