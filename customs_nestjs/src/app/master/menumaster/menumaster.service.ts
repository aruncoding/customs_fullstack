/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  Inject,
} from '@nestjs/common';
import { CreateMenumasterDto } from './dto/create-menumaster.dto';
import { UpdateMenumasterDto } from './dto/update-menumaster.dto';
import { MenuMasterEntity } from './entities/menumaster.entity';
import { Repository } from 'typeorm';
@Injectable()
export class MenumasterService {
  constructor(
    @Inject('MENUMASTER_REPOSITORY')
    private readonly menumasterRepository: Repository<MenuMasterEntity>,
  ) {}


  findAll() {
    return `This action returns all menumaster`;
  }

  findOne(id: number) {
    return `This action returns a #${id} menumaster`;
  }

  update(id: number, updateMenumasterDto: UpdateMenumasterDto) {
    return `This action updates a #${id} menumaster`;
  }

  remove(id: number) {
    return `This action removes a #${id} menumaster`;
  }
}
