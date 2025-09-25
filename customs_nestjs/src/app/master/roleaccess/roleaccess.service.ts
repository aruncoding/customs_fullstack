import { Inject, Injectable } from '@nestjs/common';
import { CreateRoleaccessDto } from './dto/create-roleaccess.dto';
import { UpdateRoleaccessDto } from './dto/update-roleaccess.dto';
import { RoleaccessEntity } from './entities/roleaccess.entity';
import { Repository } from 'typeorm';
@Injectable()
export class RoleaccessService {

  constructor(
    @Inject('ROLEACCESS_REPOSITORY')
    private readonly roleaccessRepo: Repository<RoleaccessEntity>,
  ) { }

  create(createRoleaccessDto: CreateRoleaccessDto) {
    return 'This action adds a new roleaccess';
  }

  async getAllRoleAccess(user) {
    const roleName = user.loginId.role.role; // 👈 role from logged-in user

    // Fetch roleaccess + joined menu + joined role
    const roleAccessList = await this.roleaccessRepo.find({
      relations: ['menu', 'role'],
      where: { isActive: true, isDeleted: false },
      order: { orderBy: 'ASC' },
    });

    // Filter by logged-in role
    const filteredMenus = roleAccessList.filter(
      (ra) => ra.role?.role === roleName,
    );

    // Transform to required response format
    const menuList = filteredMenus.map((ra) => ({
      name: ra.menu?.name,              // from menumaster
      icon: ra.menu?.iconName,              // from menumaster
      role: [ra.role?.role],            // array with role name
      route: ra.menu?.route,            // from menumaster
      // children: ra.menu?.children || [] // if you have nested menus
    }));

    return { menuList };
  }

  findOne(id: number) {
    return `This action returns a #${id} roleaccess`;
  }

  update(id: number, updateRoleaccessDto: UpdateRoleaccessDto) {
    return `This action updates a #${id} roleaccess`;
  }

  remove(id: number) {
    return `This action removes a #${id} roleaccess`;
  }
}
