import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateReasonmasterDto } from './dto/create-reasonmaster.dto';
import { UpdateReasonmasterDto } from './dto/update-reasonmaster.dto';
import { ReasonmasterEntity } from './entities/reasonmaster.entity';
import { Repository } from 'typeorm';
@Injectable()
export class ReasonmasterService {

  constructor(
    @Inject('REASONMASTER_REPOSITORY')
    private readonly reasonmasterRepository: Repository<ReasonmasterEntity>,
  ) { }

  async getAllReason(user) {
    try {
      const getAllData = await this.reasonmasterRepository.find({
        where: { isDeleted: false, isActive: true },
      });
      return {
        code: 200,
        message: 'Fetch All Reason Data Successfully!',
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
