import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class ForumService {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [posts, total] = await Promise.all([
      prisma.forumPost.findMany({
        skip,
        take: limit,
        include: {
          author: {
            select: { id: true, username: true, avatar: true },
          },
          category: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.forumPost.count(),
    ]);

    return {
      data: posts,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string) {
    const post = await prisma.forumPost.findUnique({
      where: { id },
      include: {
        author: {
          select: { id: true, username: true, avatar: true },
        },
        category: true,
        replies: {
          include: {
            author: {
              select: { id: true, username: true, avatar: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (post) {
      await prisma.forumPost.update({
        where: { id: post.id },
        data: { viewCount: post.viewCount + 1 },
      });
    }

    return post;
  }

  async create(data: any) {
    return prisma.forumPost.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.forumPost.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.forumPost.delete({ where: { id } });
  }
}
