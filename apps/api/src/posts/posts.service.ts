import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class PostsService {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        skip,
        take: limit,
        where: { status: 'published' },
        include: {
          author: {
            select: { id: true, username: true, avatar: true },
          },
          category: true,
        },
        orderBy: { publishedAt: 'desc' },
      }),
      prisma.post.count({ where: { status: 'published' } }),
    ]);

    return {
      data: posts,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findBySlug(slug: string) {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: { id: true, username: true, avatar: true },
        },
        category: true,
        comments: {
          include: {
            author: {
              select: { id: true, username: true, avatar: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    // 增加阅读量
    if (post) {
      await prisma.post.update({
        where: { id: post.id },
        data: { viewCount: post.viewCount + 1 },
      });
    }

    return post;
  }

  async create(data: any) {
    return prisma.post.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.post.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.post.delete({ where: { id } });
  }
}
