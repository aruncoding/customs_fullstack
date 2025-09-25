/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MenumasterService } from './menumaster.service';
import { UpdateMenumasterDto } from './dto/update-menumaster.dto';

@Controller('menumaster')
export class MenumasterController {
  constructor(private readonly menumasterService: MenumasterService) {}

  @Get()
  findAll() {
    return this.menumasterService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.menumasterService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMenumasterDto: UpdateMenumasterDto,
  ) {
    return this.menumasterService.update(+id, updateMenumasterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.menumasterService.remove(+id);
  }
}
