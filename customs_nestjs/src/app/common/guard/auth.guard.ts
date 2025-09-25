/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { Repository } from 'typeorm';
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';
import contextService = require('request-context');

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @Inject('USERS_REPOSITORY')
    private readonly userRepository: Repository<UsersEntity>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    if (!request.headers.authorization) {
      throw new HttpException('Token not provided', HttpStatus.UNAUTHORIZED);
    }

    // 🔹 Decode JWT
    // eslint-disable-next-line prettier/prettier
    const decoded: any = await this.validateToken(request.headers.authorization);

    // 🔹 Ensure token exists in DB
    const tokenString = request.headers.authorization.split(' ')[1];
    const tokenData = await this.userRepository.findOne({
      where: { token: tokenString },
    });

    if (!tokenData) {
      throw new HttpException('Invalid token', HttpStatus.FORBIDDEN);
    }
    // 🔹 Fetch the logged-in user
    const login = await this.userRepository.findOne({
      where: { id: decoded.sub, isDeleted: false }, // ✅ use `sub` from JWT payload
      relations: ['role', 'port'],
    });

    if (!login) {
      throw new HttpException('User not found', HttpStatus.FORBIDDEN);
    }
    // Attach user to request in your expected format
    const data = { loginId: login };
    request.user = data;
    request.loginId = login; // ✅ now you can use req.loginId.id directly
    contextService.set('request:user', data);

    return true;
  }

  async validateToken(auth: string) {
    if (auth.split(' ')[0] !== 'Bearer') {
      throw new HttpException('Invalid Token', HttpStatus.FORBIDDEN);
    }
    const token = auth.split(' ')[1];
    try {
      if (!process.env.JWT_SECRET) {
        throw new HttpException(
          'JWT secret is not defined',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      return jwt.verify(token, process.env.JWT_SECRET as string);
    } catch (err) {
      const message = 'Token error: ' + (err.message || err.name);
      throw new HttpException(message, HttpStatus.FORBIDDEN);
    }
  }
}
