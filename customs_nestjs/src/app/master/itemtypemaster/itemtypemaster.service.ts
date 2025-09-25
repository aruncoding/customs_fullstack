import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateItemtypemasterDto } from './dto/create-itemtypemaster.dto';
import { UpdateItemtypemasterDto } from './dto/update-itemtypemaster.dto';
import { Repository } from 'typeorm';
import { ItemtypemasterEntity } from './entities/itemtypemaster.entity';
@Injectable()
export class ItemtypemasterService {
  constructor(
    @Inject('ITEMSTYPEMASTER_REPOSITORY')
    private readonly itemtypemasterRepository: Repository<ItemtypemasterEntity>,
  ) { }

  async getAllItemType(user) {
    try {
      const getAllData = await this.itemtypemasterRepository.find({
        where: { isDeleted: false, isActive: true },
      });
      return {
        code: 200,
        message: 'Fetch All Item Type Data Successfully!',
        data: getAllData,
      };
    } catch (err) {
      console.log(err);
      throw new InternalServerErrorException(
        err.message || 'Internal Server Error',
      );
    }
  }


}
