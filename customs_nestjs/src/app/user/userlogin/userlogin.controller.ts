/* eslint-disable @typescript-eslint/no-unsafe-argument */
 
 
/* eslint-disable @typescript-eslint/no-unsafe-return */
 
import {
  Body,
  Controller,
  Get,
  Delete,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
  UsePipes,
  Put,
  Param,
  HttpException,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiBadRequestResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { UserloginService } from './userlogin.service';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';
import { Auth } from 'src/app/common/decorator/auth.decorator';
@ApiTags('Authentication / Profile')
@Controller('usermanagement')
export class UserloginController {
  constructor(private readonly userloginService: UserloginService) { }

  @ApiOperation({ summary: 'User Signup' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'User registered successfully',
  })
  @Auth()
  @Post('signup')
  async signup(@Request() req, @Body() data: SignupDto) {
    // console.log("req",req.user.loginId.id);
    return this.userloginService.signup(req.user, data);
  }

  @ApiOperation({ summary: 'Create Superadmin' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Create Superadmin successfully',
  })
  @Post('createsuperadmin')
  async createSuperadmin(@Body() data: SignupDto) {
    return this.userloginService.createSuperadmin(data);
  }

  @ApiOperation({ summary: 'User Login' })
  @ApiResponse({ status: HttpStatus.OK, description: 'User Login' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiBadRequestResponse({ description: 'Bad Request' })
  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() data: LoginDto) {
    return this.userloginService.login(data);
  }

  @ApiOperation({ summary: 'User List' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'User List Fetched Successfully',
  })
  @Auth()
  @Get('userdetails')
  async userDetails(@Request() req) {
    return this.userloginService.userDetails(req.user);
  }

  @ApiOperation({ summary: ' Get User Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'User details fetched successfully',
  })
  @Auth()
  @Get('getuserbyid/:id')
  async getUserById(@Param('id') id: string) {
    return this.userloginService.getUserById(id);
  }

  @ApiOperation({ summary: 'Update User Details' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Category Updated Successfully',
  })
  @Auth()
  @Put('edituserdetails/:id')
  editUserDetails(@Param('id') id: string, @Body() updateDto: SignupDto) {
    return this.userloginService.editUserDetails(id, updateDto);
  }

  @ApiOperation({ summary: 'Delete User by id' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Delete User by id',
  })
  @Auth()
  @Delete('deleteuser/:id')
  async deleteUser(@Param('id') id: string) {
    return this.userloginService.deleteUser(id);
  }

  @ApiOperation({ summary: 'User Logout' })
  @ApiResponse({ status: HttpStatus.OK, description: 'User Logout' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiBadRequestResponse({ description: 'Bad Request' })
  @HttpCode(HttpStatus.OK)
  @Post('logout')
  @Auth()
  logout(@Request() req) {
    return this.userloginService.logout(req);
  };
}
