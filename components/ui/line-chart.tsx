"use client"

import { useEffect, useRef } from "react"
import Chart from "chart.js/auto"

interface DataPoint {
  label: string
  value: number
}

interface LineChartProps {
  data: DataPoint[]
  height?: number
  title?: string
  xAxisLabel?: string
  yAxisLabel?: string
  color?: string
  gridLines?: boolean
}

export function LineChart({
  data,
  height = 300,
  title = "",
  xAxisLabel = "",
  yAxisLabel = "",
  color = "#0cb1d8",
  gridLines = true,
}: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    // 销毁旧图表
    if (chartRef.current) {
      chartRef.current.destroy()
    }

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    // 创建渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, `${color}33`) // 添加透明度
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)")

    // 创建新图表
    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map((item) => item.label),
        datasets: [
          {
            label: title,
            data: data.map((item) => item.value),
            borderColor: color,
            backgroundColor: gradient,
            borderWidth: 3,
            tension: 0.3, // 使线条更平滑
            fill: true,
            pointBackgroundColor: "#fff",
            pointBorderColor: color,
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: !!title,
            position: "top" as const,
            labels: {
              font: {
                size: 12,
                family: "Inter, sans-serif",
              },
              color: "#6b7280",
            },
          },
          tooltip: {
            backgroundColor: "#fff",
            titleColor: "#111827",
            bodyColor: "#6b7280",
            borderColor: "#e5e7eb",
            borderWidth: 1,
            padding: 10,
            boxPadding: 6,
            usePointStyle: true,
            callbacks: {
              label: (context) => `${context.dataset.label || ""}: ¥${context.parsed.y.toLocaleString("zh-CN")}`,
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: gridLines,
              color: "#e5e7eb",
              drawBorder: false,
            },
            title: {
              display: !!xAxisLabel,
              text: xAxisLabel,
              color: "#6b7280",
              font: {
                size: 12,
                family: "Inter, sans-serif",
              },
            },
            ticks: {
              color: "#6b7280",
              font: {
                size: 12,
                family: "Inter, sans-serif",
              },
            },
          },
          y: {
            grid: {
              display: gridLines,
              color: "#e5e7eb",
              drawBorder: false,
            },
            title: {
              display: !!yAxisLabel,
              text: yAxisLabel,
              color: "#6b7280",
              font: {
                size: 12,
                family: "Inter, sans-serif",
              },
            },
            ticks: {
              color: "#6b7280",
              font: {
                size: 12,
                family: "Inter, sans-serif",
              },
              callback: (value) => `¥${(Number(value) / 1000).toFixed(0)}k`,
            },
            beginAtZero: true,
          },
        },
        interaction: {
          mode: "index" as const,
          intersect: false,
        },
        elements: {
          line: {
            borderJoinStyle: "round" as const,
          },
        },
      },
    })

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [data, height, title, xAxisLabel, yAxisLabel, color, gridLines])

  return <canvas ref={canvasRef} height={height} />
}
