import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

export interface CreateFormEntryDto {
  field1: string;
  field2: string;
  userId: number;
}

export interface FormEntryWithUser {
  id: number;
  field1: string;
  field2: string;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: number;
    name: string;
    email: string | null;
  };
}

@Injectable()
export class FormEntryService {
  constructor(private prisma: PrismaService) {}

  // 创建表单条目
  async create(data: CreateFormEntryDto) {
    console.log('🔍 [FormEntry Service] create() called with:', data);

    return this.prisma.formEntry.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // 获取所有表单条目
  async findAll(): Promise<FormEntryWithUser[]> {
    console.log('🔍 [FormEntry Service] findAll() called');

    return this.prisma.formEntry.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // 根据ID获取表单条目
  async findOne(id: number) {
    console.log('🔍 [FormEntry Service] findOne() called with id:', id);

    return this.prisma.formEntry.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // 删除表单条目
  async remove(id: number) {
    console.log('🔍 [FormEntry Service] remove() called with id:', id);

    return this.prisma.formEntry.delete({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // 创建默认用户（如果不存在）
  async createDefaultUser() {
    const existingUser = await this.prisma.user.findFirst();
    if (!existingUser) {
      return this.prisma.user.create({
        data: {
          name: 'Default User',
          email: 'default@example.com',
        },
      });
    }
    return existingUser;
  }
}
