import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { FormEntryService, CreateFormEntryDto } from './form-entry.service';

@Controller('form-entries')
export class FormEntryController {
  constructor(private readonly formEntryService: FormEntryService) {}

  // 获取所有表单条目
  @Get()
  async findAll() {
    console.log('📝 [FormEntry Controller] GET /form-entries called');
    return this.formEntryService.findAll();
  }

  // 创建新的表单条目
  @Post()
  async create(
    @Body()
    createFormEntryDto: Omit<CreateFormEntryDto, 'userId'> & {
      userId?: number;
    },
  ) {
    // 如果没有提供userId，使用默认用户
    let userId = createFormEntryDto.userId;
    if (!userId) {
      const defaultUser = await this.formEntryService.createDefaultUser();
      userId = defaultUser.id;
    }

    const data: CreateFormEntryDto = {
      field1: createFormEntryDto.field1,
      field2: createFormEntryDto.field2,
      userId: userId,
    };

    return this.formEntryService.create(data);
  }

  // 根据ID获取表单条目
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    console.log(
      '📝 [FormEntry Controller] GET /form-entries/:id called with id:',
      id,
    );
    return this.formEntryService.findOne(id);
  }

  // 删除表单条目
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    console.log(
      '📝 [FormEntry Controller] DELETE /form-entries/:id called with id:',
      id,
    );
    return this.formEntryService.remove(id);
  }
}
