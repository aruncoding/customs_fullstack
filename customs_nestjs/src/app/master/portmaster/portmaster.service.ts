/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePortmasterDto } from './dto/create-portmaster.dto';
import { UpdatePortmasterDto } from './dto/update-portmaster.dto';
import { PortmasterEntity } from './entities/portmaster.entity';
import { Repository } from 'typeorm';
import { Inject } from '@nestjs/common';
@Injectable()
export class PortmasterService {
  constructor(
    @Inject('PORTMASTER_REPOSITORY')
    private readonly portmasterRepository: Repository<PortmasterEntity>,
  ) {}

  async getAllPort() {
    try {
      const getAllData = await this.portmasterRepository.find({
        where: { isDeleted: false, isActive: true },
      });
      return {
        code: 200,
        message: 'Fetch All Port Data Successfully!',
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
