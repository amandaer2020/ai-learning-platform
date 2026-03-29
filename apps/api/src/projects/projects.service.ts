import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class ProjectsService {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        skip,
        take: limit,
        where: { status: 'published' },
        include: {
          author: {
            select: { id: true, username: true, avatar: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.project.count({ where: { status: 'published' } }),
    ]);

    return {
      data: projects,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: {
        author: {
          select: { id: true, username: true, avatar: true },
        },
      },
    });
  }

  async create(data: any) {
    return prisma.project.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.project.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.project.delete({ where: { id } });
  }
}
