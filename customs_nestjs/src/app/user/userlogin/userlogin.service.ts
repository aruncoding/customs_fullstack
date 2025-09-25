/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unsafe-argument */

/* eslint-disable @typescript-eslint/no-unsafe-call */


import {
  Injectable,
  Inject,
  NotFoundException,
  UnauthorizedException,
  ConflictException,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { RolemasterEntity } from 'src/app/master/rolemaster/entity/rolemaster.entity';
import { UsersEntity } from './entity/users.entity';
import { LoginDto } from './dto/login.dto';
import { Not, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignupDto } from './dto/signup.dto';

@Injectable()
export class UserloginService {
  constructor(
    @Inject('USERS_REPOSITORY')
    private readonly usersRepository: Repository<UsersEntity>,
    @Inject('ROLEMASTER_REPOSITORY')
    private readonly rolemasterRepository: Repository<RolemasterEntity>,
    private readonly jwtService: JwtService,
  ) { }

  async signup(req: any, data: SignupDto) {
    const existingUser = await this.usersRepository.findOne({
      where: {
        personalEmail: data.personalEmail,
        officialEmail: data.officialEmail,
        isDeleted: false,
      },
    });

    if (existingUser) {
      throw new ConflictException('User already exists with this email');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = this.usersRepository.create({
      personalEmail: data.personalEmail,
      officialEmail: data.officialEmail,
      hashedPassword: hashedPassword,
      password: data.password,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      title: data.title,
      gender: data.gender,
      dateOfBirth: data.dateOfBirth,
      contactNumber: data.contactNumber,
      roleId: data.roleId, // ✅ use roleId instead of role object
      portId: data.portId,
      isActive: true,
      isDeleted: false,
      createdBy: req.loginId.id,
      warehouseId: data.warehouseId
    });

    await this.usersRepository.save(newUser);

    return {
      message: 'Signup successfully',
      //   token,
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.officialEmail,
        roleId: newUser.roleId,
        portId: newUser.portId,
      },
    };
  }

  async createSuperadmin(data: SignupDto) {
    const existingUser = await this.usersRepository.findOne({
      where: {
        personalEmail: data.personalEmail,
        officialEmail: data.officialEmail,
        isDeleted: false,
      },
    });

    if (existingUser) {
      throw new ConflictException('User already exists with this email');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = this.usersRepository.create({
      personalEmail: data.personalEmail,
      officialEmail: data.officialEmail,
      hashedPassword: hashedPassword,
      password: data.password,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      title: data.title,
      gender: data.gender,
      dateOfBirth: data.dateOfBirth,
      contactNumber: data.contactNumber,
      roleId: data.roleId, // ✅ use roleId instead of role object
      portId: data.portId,
      isActive: true,
      isDeleted: false,
    });

    await this.usersRepository.save(newUser);

    return {
      message: 'Signup successfully',
      //   token,
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.officialEmail,
        roleId: newUser.roleId,
        portId: newUser.portId,
      },
    };
  }

  async login(data: LoginDto) {
    const user = await this.usersRepository.findOne({
      where: { officialEmail: data.useremail, isDeleted: false },
      relations: ['role','port'],
    });
    console.log('user details', user?.port)
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isMatch = await bcrypt.compare(data.password, user.hashedPassword);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      email: user.personalEmail,
      role: user.role,
      port: user.port,
    };

    const token = await this.jwtService.signAsync(payload);

    // ✅ users table ke token column me update karo
    await this.usersRepository.update(user.id, { token });

    return {
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.personalEmail,
        role: user.role,
        port: user.port,
      },
    };
  }

  async userDetails(req: any) {
    console.log("req in service", req.loginId.id);
    const users = await this.usersRepository.find({
      where: {
        isDeleted: false,
        isActive: true,
        createdByUser: { id: req.loginId.id }, // 👈 relation filter
      },
      relations: ['role', 'port'],
      order: { createdAt: 'DESC' },
    });

    const safeUsers = users.map((u) => ({
      id: u.id,
      firstName: u.firstName,
      lastName: u.lastName,
      officialEmail: u.officialEmail,
      personalEmail: u.personalEmail,
      role: u.role.role,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
      contactNumber: u.contactNumber,
      portName: u.port.portName,
    }));

    return {
      message: users.length
        ? 'User details fetched successfully'
        : 'No users found',
      data: safeUsers,
    };
  }

  async getUserById(id: string) {
    const result = await this.usersRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.role', 'role') // join role relation
      .leftJoinAndSelect('user.port', 'port') // join role relation
      .where('user.id = :id', { id })
      .andWhere('user.isDeleted = :isDeleted', { isDeleted: false })
      .select([
        // user fields
        'user.id',
        'user.personalEmail',
        'user.officialEmail',
        'user.title',
        'user.firstName',
        'user.middleName',
        'user.lastName',
        'user.gender',
        'user.dateOfBirth',
        'user.contactNumber',
        'user.password', // if you really want to send (not recommended in production)
        'user.warehouseId',
        // role fields
        'role.id',
        'role.role',
        'role.orderBy',
        'role.isActive',
        'role.isDeleted',
        'role.createdAt',
        'role.updatedAt',
        'port.id',
        'port.portName',
      ])
      .getOne();

    return {
      message: result ? 'User details fetched successfully' : 'No user found',
      data: result ?? {},
    };
  }

  async editUserDetails(id: string, updateDto: SignupDto) {
    // Check if user exists
    const user = await this.usersRepository.findOne({
      where: { id, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // ✅ Check uniqueness of personalEmail
    if (updateDto.personalEmail) {
      const existingPersonal = await this.usersRepository.findOne({
        where: {
          personalEmail: updateDto.personalEmail,
          id: Not(id), // exclude current user
          isDeleted: false,
        },
      });
      if (existingPersonal) {
        throw new ConflictException(
          'Personal email is already in use by another user',
        );
      }
    }

    // ✅ Check uniqueness of officialEmail
    if (updateDto.officialEmail) {
      const existingOfficial = await this.usersRepository.findOne({
        where: {
          officialEmail: updateDto.officialEmail,
          id: Not(id), // exclude current user
          isDeleted: false,
        },
      });
      if (existingOfficial) {
        throw new ConflictException(
          'Official email is already in use by another user',
        );
      }
    }

    // ✅ Update user
    await this.usersRepository.update(id, {
      ...updateDto,
      updatedAt: new Date(),
    });

    // ✅ Fetch updated user with role relation
    const updatedUser = await this.usersRepository.findOne({
      where: { id },
      relations: ['role'],
    });

    return {
      message: 'User updated successfully',
      data: updatedUser,
    };
  }

  async deleteUser(id: string): Promise<any> {
    try {
      const item = await this.usersRepository.findOne({
        where: { id: id, isDeleted: false },
      });

      if (item) {
        await this.usersRepository.update(item.id, { isDeleted: true });

        return {
          code: HttpStatus.OK,
          message: 'User Deleted successfully!',
        };
      } else {
        return {
          code: HttpStatus.NOT_FOUND,
          message: 'Data not found',
        };
      }
    } catch (error) {
      console.error('Error:', error);
      return {
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message || 'Server Error',
      };
    }
  }

  async logout(req: Request): Promise<{}> {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpException('Authorization token missing', HttpStatus.UNAUTHORIZED);
    }

    const token = authHeader.split(' ')[1];
    let decoded: any;
    try {
      decoded = this.jwtService.verify(token, { secret: process.env.JWT_SECRET });
    } catch (err) {
      throw new HttpException('Invalid or expired token', HttpStatus.UNAUTHORIZED);
    }

    const userId = decoded.sub; // 👈 payload has `sub`, not `id` (see login)
    if (!userId) {
      throw new HttpException('Invalid token payload', HttpStatus.UNAUTHORIZED);
    }

    // ✅ Check if user exists and has this token
    const user = await this.usersRepository.findOne({ where: { id: userId, token } });
    if (!user) {
      throw new HttpException('Token already expired or not found', HttpStatus.NOT_FOUND);
    }

    // ✅ Nullify the token in users table
    await this.usersRepository.update(userId, { token: null });

    return {
      statusCode: HttpStatus.OK,
      message: 'Logout successfully',
    };
  }

}
