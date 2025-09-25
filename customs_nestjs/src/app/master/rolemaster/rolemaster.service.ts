/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  Inject,
  NotFoundException,
  UnauthorizedException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { RolemasterEntity } from 'src/app/master/rolemaster/entity/rolemaster.entity';
import { Repository } from 'typeorm';
@Injectable()
export class RolemasterService {
  constructor(
    @Inject('ROLEMASTER_REPOSITORY')
    private readonly rolemasterRepository: Repository<RolemasterEntity>,
  ) {}

  async get_role_list() {
    try {
      const getAllData = await this.rolemasterRepository.find({
        where: { isDeleted: false, isActive: true },
      });
      return {
        code: 200,
        message: 'Fetch All Role Data Successfully!',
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
