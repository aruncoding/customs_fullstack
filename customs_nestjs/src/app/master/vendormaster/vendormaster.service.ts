import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateVendormasterDto } from './dto/create-vendormaster.dto';
import { UpdateVendormasterDto } from './dto/update-vendormaster.dto';
import { VendormasterEntity } from './entities/vendormaster.entity';
import { Repository } from 'typeorm';
@Injectable()
export class VendormasterService {
  constructor(
    @Inject('VENDORMASTER_REPOSITORY')
    private readonly vendormasterRepository: Repository<VendormasterEntity>,
  ) { }

  async getAllVendor() {
    try {
      const getAllData = await this.vendormasterRepository.find({
        where: { isDeleted: false, isActive: true },
      });
      return {
        code: 200,
        message: 'Fetch All Vendor Data Successfully!',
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
