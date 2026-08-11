import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/posts - 获取所有文章列表
export async function GET() {
    try {
        const posts = await prisma.post.findMany({
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json({ success: true, data: posts }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ success: false, error: '获取文章列表失败' }, { status: 500 })
    }
}

// POST /api/posts - 创建新文章
export async function POST(request: Request) {
    try {
        const data = await request.json()
        const { title, content } = data
        if (!title) {
            return NextResponse.json({ success: false, error: '标题不能为空' }, { status: 400 })
        }
        const post = await prisma.post.create({
            data: { title, content }
        })
        return NextResponse.json({ success: true, data: post }, { status: 201 })
    } catch (error) {
        return NextResponse.json({ success: false, error: '创建文章失败' }, { status: 500 })
    }
}
