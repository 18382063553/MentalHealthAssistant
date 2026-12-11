<template>
    <div class="dashboard-container">
        <el-row :gutter="20">
            <el-col v-for="(card, index) in overviewCards" :key="index" :span="6">
                <el-card>
                    <div class="card-content">
                        <div class="avatar" :class="card.bgClass">
                            <el-image :src="card.icon" style="width: 40px; height: 40px;" />
                        </div>
                        <div class="info">
                            <p class="title">{{ card.title }}</p>
                            <p class="number">{{ card.value }}{{ card.suffix }}</p>
                            <p class="subtitle-title">{{ card.subtitle }}</p>
                        </div>
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-row :gutter="20" style="margin-top: 20px;">
            <el-col :span="12">
                <el-card style="width: 100%; ">
                    <template #header>
                        <div class="card-header">情绪趋势分析</div>
                    </template>
                    <div class="chart-content">
                        <div ref="emotionChartRef" style="width: 100%;height: 300px;">
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="12">
                <el-card style="width: 100%; ">
                    <template #header>
                        <div class="card-header">咨询会话统计</div>
                    </template>
                    <div class="chart-content">
                        <div class="consultation-stats">
                            <div class="stat-item">
                                <div class="stat-label">总会话数</div>
                                <div class="stat-value">{{ dataOverview.consultationStats?.totalSessions }}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">平均时长</div>
                                <div class="stat-value">{{ dataOverview.consultationStats?.avgDurationMinutes || 0 }}
                                </div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">活跃用户</div>
                                <div class="stat-value">{{ dataOverview.systemOverview?.activeUsers || 0 }}</div>
                            </div>
                        </div>
                        <div ref="consultationChartRef" style="width: 100%;height: 240px;">
                        </div>
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-row style="margin-top: 20px;">
            <el-card style="width: 100%; ">
                <template #header>
                    <div class="card-header">用户活跃度趋势</div>
                </template>
                <div class="chart-content">
                    <div ref="userActivityChartRef" style="width: 100%;height: 300px;">
                    </div>
                </div>
            </el-card>
        </el-row>



    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { getAnalyticsOverviewData } from '@/api/admin'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import iconUrl1 from '@/assets/images/users.png'
import iconUrl2 from '@/assets/images/like.png'
import iconUrl3 from '@/assets/images/comments.png'
import iconUrl4 from '@/assets/images/smile.png'

const dataOverview = ref({})
let emotionChart = null
const emotionChartRef = ref(null)
let consultationChart = null
const consultationChartRef = ref(null)
let userActivityChart = null
const userActivityChartRef = ref(null)

// 初始化图标
const initCharts = () => {
    initEmotionChart()
    initConsultationChart()
    initUserActivityChart()
}
// 情绪趋势分析
const initEmotionChart = () => {
    if (!emotionChartRef.value) return
    // 销毁现有图表
    if (emotionChart) {
        emotionChart.dispose()
    }
    // 创建实例
    emotionChart = echarts.init(emotionChartRef.value)
    const TrendData = dataOverview.value.emotionTrend || {}
    // 配置
    const option = {
        title: { text: '情绪趋势分析', textStyle: { color: '#2d3436', fontSize: 16, fontWeight: 'bold' }, left: 'center', top: 10 },
        tooltip: { trigger: 'axis', borderColor: '#fab1a0', borderWidth: 1, textStyle: { color: '#2d3436' }, },
        legend: { data: ['平均情绪评分', '记录数量'], top: 40 },
        grid: { top: 80, bottom: '3%', left: '3%', right: '4%' },
        xAxis: { type: 'category', data: TrendData.map(item => item.date), axisLine: { lineStyle: { color: '#2d3436' } } },
        yAxis: [
            { type: 'value', name: '平均情绪评分', position: 'left', axisLine: { lineStyle: { color: '#2d3436' } } },
            { type: 'value', name: '记录数量', position: 'right', axisLine: { lineStyle: { color: '#2d3436' } } }
        ],
        series: [
            { name: '平均情绪评分', data: TrendData.map(item => item.avgMoodScore), type: 'line', smooth: true, lineStyle: { width: 3, color: '#faebaf' }, itemStyle: { color: '#faebaf' } },
            { name: '记录数量', data: TrendData.map(item => item.recordCount), type: 'line', smooth: true, lineStyle: { width: 3, color: '#eeb5a3' }, itemStyle: { color: '#eeb5a3' } }
        ],
    }
    // 渲染图表
    emotionChart.setOption(option)
}
// 用户活跃度趋势
const initUserActivityChart = () => {
    if (!userActivityChartRef.value) return
    // 销毁现有图表
    if (userActivityChart) {
        userActivityChart.dispose()
    }
    // 创建实例
    userActivityChart = echarts.init(userActivityChartRef.value)
    const activityData = dataOverview.value.userActivity || {}
    const option = {
        title: {
            text: '用户活跃度趋势',
            textStyle: {
                fontSize: 16,
                fontWeight: 600,
                color: '#2d3436'
            },
            left: 'center',
            top: 10
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#fab1a0',
            borderWidth: 1,
            textStyle: {
                color: '#2d3436'
            }
        },
        legend: {
            data: ['活跃用户', '新增用户', '日记用户', '咨询用户'],
            top: 40,
            textStyle: {
                color: '#636e72'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: 80,
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: activityData.map(item => item.date),
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            axisLabel: {
                color: '#636e72'
            }
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                color: '#636e72'
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.1)'
                }
            }
        },
        series: [
            {
                name: '活跃用户',
                type: 'line',
                data: activityData.map(item => item.activeUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#a29bfe'
                },
                itemStyle: {
                    color: '#a29bfe'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(162, 155, 254, 0.4)' },
                            { offset: 1, color: 'rgba(162, 155, 254, 0.1)' }
                        ]
                    }
                }
            },
            {
                name: '新增用户',
                type: 'line',
                data: activityData.map(item => item.newUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#fdcb6e'
                },
                itemStyle: {
                    color: '#fdcb6e'
                }
            },
            {
                name: '日记用户',
                type: 'line',
                data: activityData.map(item => item.diaryUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#00b894'
                },
                itemStyle: {
                    color: '#00b894'
                }
            },
            {
                name: '咨询用户',
                type: 'line',
                data: activityData.map(item => item.consultationUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#fab1a0'
                },
                itemStyle: {
                    color: '#fab1a0'
                }
            }
        ]
    }
    userActivityChart.setOption(option)
}
// 咨询会话统计
const initConsultationChart = () => {
    if (!consultationChartRef.value) return
    // 销毁现有图表
    if (consultationChart) {
        consultationChart.dispose()
    }
    // 创建实例
    consultationChart = echarts.init(consultationChartRef.value)
    const dailyTrend = dataOverview.value.consultationStats.dailyTrend || {}
    // 配置
    const option = {
        title: {
            text: '咨询活动统计',
            textStyle: {
                fontSize: 16,
                fontWeight: 600,
                color: '#2d3436'
            },
            left: 'center',
            top: 10
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#fab1a0',
            borderWidth: 1,
            textStyle: {
                color: '#2d3436'
            }
        },
        legend: {
            data: ['会话数量', '参与用户数'],
            top: 40,
            textStyle: {
                color: '#636e72'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: 80,
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: dailyTrend.map(item => item.date),
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            axisLabel: {
                color: '#636e72'
            }
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                color: '#636e72'
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.1)'
                }
            }
        },
        series: [
            {
                name: '会话数量',
                type: 'bar',
                data: dailyTrend.map(item => item.sessionCount),
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: '#74b9ff' },
                            { offset: 1, color: '#0984e3' }
                        ]
                    }
                },
                barWidth: '40%'
            },
            {
                name: '参与用户数',
                type: 'bar',
                data: dailyTrend.map(item => item.userCount),
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: '#fdcb6e' },
                            { offset: 1, color: '#f39c12' }
                        ]
                    }
                },
                barWidth: '40%'
            }
        ]
    }
    // 渲染图表
    consultationChart.setOption(option)
}


onMounted(() => {
    getAnalyticsOverviewData().then(res => {
        dataOverview.value = res || {}
        initCharts()
    }).catch(err => {
        ElMessage.error(err.message || '获取数据失败')
    })
})

const overviewCards = computed(() => {
    const overview = dataOverview.value.systemOverview || {}
    return [
        {
            title: '总用户数',
            value: overview.totalUsers || 0,
            subtitle: `活跃用户：${overview.activeUsers || 0}`,
            icon: iconUrl1,
            bgClass: 'users'
        },
        {
            title: '情绪日志',
            value: overview.totalDiaries || 0,
            subtitle: `今日新增：${overview.todayNewDiaries || 0}`,
            icon: iconUrl2,
            bgClass: 'like'
        },
        {
            title: '咨询会话',
            value: overview.totalSessions || 0,
            subtitle: `今日新增：${overview.todayNewSessions || 0}`,
            icon: iconUrl3,
            bgClass: 'comments'
        },
        {
            title: '平均情绪',
            value: overview.avgMoodScore || 0,
            suffix: '/10',
            subtitle: '情绪健康指数',
            icon: iconUrl4,
            bgClass: 'smile'
        }
    ]
})
</script>
<style scoped lang="scss">
.dashboard-container {
    .card-content {
        display: flex;
        align-items: center;

        .avatar {
            margin-right: 12px;
            width: 60px;
            height: 60px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;

            &.users {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            &.like {
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            }

            &.comments {
                background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            }

            &.smile {
                background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            }
        }

        .info {
            .title {
                font-size: 14px;
                color: #7f8c8d;
                margin-bottom: 4px;
            }

            .number {
                font-size: 24px;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 4px
            }

            .subtitle-title {
                font-size: 12px;
                color: #95a5a6;
            }
        }
    }

    .chart-content {
        padding: 20px;
        height: 300px;
        position: relative;

        canvas {
            width: 100% !important;
            height: 100% !important;
        }

        .consultation-stats {
            display: flex;
            justify-content: space-around;
            margin-bottom: 20px;

            .stat-item {
                text-align: center;

                .stat-label {
                    font-size: 12px;
                    color: #7f8c8d;
                    margin-bottom: 4px;
                }

                .stat-value {
                    font-size: 18px;
                    font-weight: 600;
                    color: #2c3e50;
                }
            }
        }
    }
}
</style>
