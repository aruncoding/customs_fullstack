/* eslint-disable @typescript-eslint/no-unsafe-enum-comparison */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unsafe-argument */


import { BadRequestException, ForbiddenException, HttpStatus, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateInspectorlogDto } from './dto/create-inspectorlog.dto';
import { UpdateInspectorlogDto } from './dto/update-inspectorlog.dto';
import { UsersEntity } from 'src/app/user/userlogin/entity/users.entity';
import { ApprovalStatus, NewLogsEntity } from './entities/logs.entity';
import { ItemsEntity } from './entities/itemdetails.entity';
import { Brackets, FindManyOptions, Repository } from 'typeorm';
import { ItemAttachmentEntity } from './entities/itemattachment.entity';
import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { SectionmasterEntity } from 'src/app/warehousemanagement/warehousemaster/entities/section.entity';
import { ReasonmasterEntity } from 'src/app/master/reasonmaster/entities/reasonmaster.entity';
@Injectable()
export class InspectorlogService {
  constructor(
    @Inject('USERS_REPOSITORY')
    private readonly usersRepository: Repository<UsersEntity>,
    @Inject('LOGS_REPOSITORY')
    private readonly newlogsRepository: Repository<NewLogsEntity>,
    @Inject('ITEMSDETAILS_REPOSITORY')
    private readonly itemdetailsRepository: Repository<ItemsEntity>,
    @Inject('ITEMATTACHMENT_REPOSITORY')
    private readonly itemattachmentRepository: Repository<ItemAttachmentEntity>,
    @Inject('SECTIONMASTER_REPOSITORY')
    private readonly sectionRepository: Repository<SectionmasterEntity>,
    @Inject('REASONMASTER_REPOSITORY')
    private readonly reasonMasterRepository: Repository<ReasonmasterEntity>,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) { }

  private async generateLogRefNo(): Promise<string> {
    const count = await this.newlogsRepository.count();
    const nextNumber = count + 1;
    const padded = String(nextNumber).padStart(5, '0');
    return `LOG/${new Date().getFullYear()}/${padded}`;
  }

  private async generateItemRefTag(start?: number): Promise<string> {
    let count: number;
    if (start !== undefined) {
      count = start; // agar loop me pass karte ho
    } else {
      count = await this.itemdetailsRepository.count() + 1;
    }

    const padded = String(count).padStart(5, '0');
    return `ITEM/${new Date().getFullYear()}/${padded}`;
  }

  async createInspectorlog(dto: CreateInspectorlogDto, files: any, user: any) {
    // 🔹 Generate log reference
    console.log("dtossss", dto)
    const logRefNo = await this.generateLogRefNo();

    // 🔹 Handle log-level attachment
    const logFile = files?.attachment?.[0];
    const logAttachment = logFile ? `uploaded_files/${logFile.filename}` : null;

    // 🔹 Create main log
    const logEntity = this.newlogsRepository.create({
      date: dto.date,
      name: dto.name,
      nationality: dto.nationality,
      userId: dto.id,
      storeId: dto.storeId,
      phoneNumber: dto.phoneNumber,
      portId: dto.portId,
      attachment: logAttachment,
      attachmentName: logFile?.originalname || null,
      createdBy: user.loginId.id,
      logRefNo,
    });

    const newLog = await this.newlogsRepository.save(logEntity);

    console.log("itemsss", dto.items);

    // 🔹 Normalize items
    // let items: any[] = [];
    // if (dto.items) {
    //   if (typeof dto.items === 'string') {
    //     try {
    //       items = JSON.parse(dto.items);
    //     } catch (err) {
    //       throw new Error('Invalid items format');
    //     }
    //   } else {
    //     items = dto.items;
    //   }
    // }

    // 🔹 Normalize items
    let items: any[] = [];
    if (dto.items) {
      if (typeof dto.items === 'string') {
        try {
          const parsed = JSON.parse(dto.items);
          items = Array.isArray(parsed) ? parsed : [parsed]; // ✅ hamesha array
        } catch (err) {
          throw new Error('Invalid items format');
        }
      } else {
        items = Array.isArray(dto.items) ? dto.items : [dto.items]; // ✅ hamesha array
      }
    }


    // 🔹 Handle items
    if (items && items.length > 0) {
      const itemsToSave: ItemsEntity[] = [];
      console.log("items.length111", items.length);

      // 🔹 Get base count once
      let itemCount = await this.itemdetailsRepository.count();

      for (const itemDto of items) {
        itemCount++; // increment for each new item
        const itemRefTag = await this.generateItemRefTag(itemCount);

        console.log("newLog.id11", newLog.id);
        console.log(" itemDto.quantity11", itemDto.quantity);
        console.log("itemDto.reasonId22", itemDto.reasonId);
        console.log("itemDto.itemTypeId44", itemDto.itemTypeId);

        // const newItem = this.itemdetailsRepository.create({
        //   logId: newLog.id,
        //   itemDescription: itemDto.itemDescription,
        //   quantity: itemDto.quantity,
        //   reasonId: itemDto.reasonId,
        //   vendorId: itemDto.vendorId || null,
        //   itemTypeId: itemDto.itemTypeId,
        //   itemRefTag,
        //   createdBy: user.loginId.id,
        //   inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
        //   capacity: itemDto.quantity * 10
        // });

        const newItem = this.itemdetailsRepository.create({
          logId: newLog.id,
          reasonId: itemDto.reasonId && itemDto.reasonId.trim() !== '' ? itemDto.reasonId : null,
          vendorId: itemDto.vendorId && itemDto.vendorId.trim() !== '' ? itemDto.vendorId : null,
          itemTypeId: itemDto.itemTypeId && itemDto.itemTypeId.trim() !== '' ? itemDto.itemTypeId : null,
          itemDescription: itemDto.itemDescription || '',
          quantity: itemDto.quantity,
          capacity: itemDto.quantity * 10,
          itemRefTag,
          createdBy: user.loginId.id,
          inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
          storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
          warehouseId: itemDto.warehouseTypeId || null,
          rowId: itemDto.rowTypeId || null,
          shelfId: itemDto.shelfTypeId || null,
          sectionId: itemDto.sectionTypeId || null,
        });


        itemsToSave.push(newItem);
      }

      const savedItems = await this.itemdetailsRepository.save(itemsToSave);
      newLog.items = savedItems;
    }

    return { message: 'Log created successfully', data: newLog };
  }




  async getLogDetails(status: string, req: any) {
    const role = req.loginId.role.role;
    const userId = req.loginId.id;
    const storeId = req.loginId.portId;

    // ✅ Allowed roles check
    if (!['Inspector', 'Storekeeper', 'Head Section'].includes(role)) {
      throw new BadRequestException('You are not authorized to view the logs');
    }

    // ✅ Base query
    const qb = this.newlogsRepository
      .createQueryBuilder('log')
      .leftJoin('log.items', 'item', 'item.isDeleted = :itemDeleted', { itemDeleted: false })
      .leftJoin('log.port', 'port', 'port.isDeleted = :portDeleted', { portDeleted: false })
      .leftJoin('log.store', 'store', 'store.isDeleted = :storeDeleted', { storeDeleted: false })
      .select([
        'log.id',
        'log.date',
        'log.name',
        'log.nationality',
        'log.phoneNumber',
        'log.Storestatus',
        'log.HeadSectionstatus',
        'log.createdAt',
        'log.updatedAt',
        'log.userId',
        'port.portName AS portName',
        'store.portName AS storeName',
      ])
      .addSelect('COUNT(item.id)', 'itemsCount')
      .where('log.isDeleted = :logDeleted', { logDeleted: false })
      .groupBy('log.id')
      .addGroupBy('port.portName')
      .addGroupBy('store.portName')
      .orderBy('log.createdAt', 'DESC');

    // ✅ Role + Status conditions
    if (role === 'Inspector') {
      qb.andWhere('log.createdBy = :userId', { userId });

      if (status === 'Pending') {
        qb.andWhere('log.Storestatus = :st', { st: 'Pending' });
      } else if (status === 'Approved') {
        qb.andWhere('log.Storestatus = :st', { st: 'Approved' });
      } else if (status === 'Declined') {
        qb.andWhere('log.Storestatus = :st', { st: 'Declined' });
      }
    }

    else if (role === 'Storekeeper') {
      qb.andWhere('log.storeId = :storeId', { storeId });

      if (status === 'Pending') {
        console.log('1');
        qb.andWhere('log.Storestatus = :st', { st: 'Pending' });
      } else if (status === 'Approved') {
        qb.andWhere('log.Storestatus = :st', { st: 'Approved' })
          .andWhere('log.HeadSectionstatus = :hs', { hs: 'Pending' });
        console.log('2');
      } else if (status === 'Declined') {
        console.log("1111", status);

        qb.andWhere(
          new Brackets((qb1) => {
            qb1.where('log.Storestatus = :st1 AND log.HeadSectionstatus = :hs1', {
              st1: 'Declined',
              hs1: 'Pending',
            })
              .orWhere('log.Storestatus = :st2 AND log.HeadSectionstatus = :hs2', {
                st2: 'Approved',
                hs2: 'Declined',
              });
          }),
        );
      } else if (status === 'HeadSection') {
        qb.andWhere('log.Storestatus = :st', { st: 'Approved' })
          .andWhere('log.HeadSectionstatus IN (:...hs)', {
            hs: ['Pending', 'Approved', 'Declined'],
          });
        console.log('4');
      }
    }

    else if (role === 'Head Section') {
      qb.andWhere('log.storeId = :storeId', { storeId })
        .andWhere('log.Storestatus = :st', { st: 'Approved' });

      if (status === 'Pending') {
        qb.andWhere('log.HeadSectionstatus = :hs', { hs: 'Pending' });
      } else if (status === 'Approved') {
        qb.andWhere('log.HeadSectionstatus = :hs', { hs: 'Approved' });
      } else if (status === 'Declined') {
        qb.andWhere('log.HeadSectionstatus = :hs', { hs: 'Declined' });
      }
    }

    return qb.getRawMany();
  }




  // async getLogDetailsById(id: string, req: any) {
  //   console.log("idss", id)
  //   const qb = this.newlogsRepository
  //     .createQueryBuilder('log')
  //     .leftJoinAndSelect('log.items', 'item', 'item.isDeleted = :itemDeleted', { itemDeleted: false })
  //     .leftJoin('log.port', 'port')
  //     .leftJoin('log.store', 'store')
  //     .leftJoin('log.createdByUser', 'user')
  //     .leftJoin('item.reasonIds', 'reason')
  //     .where('log.id = :id', { id })
  //     .andWhere('log.isDeleted = :isDeleted', { isDeleted: false })
  //     .select([
  //       'log.id',
  //       'log.date',
  //       'log.name',
  //       'log.nationality',
  //       'log.phoneNumber',
  //       'log.Storestatus',
  //       'log.HeadSectionstatus',
  //       'log.userId',
  //       'log.attachment',
  //       'log.attachmentName',
  //       'log.reason',
  //       'log.logRefNo',
  //       'user.id',
  //       'user.firstName',
  //       'user.lastName',
  //       'user.personalEmail',
  //       'port.id',
  //       'port.portName',
  //       'store.id',
  //       'store.portName',
  //       'item.id',
  //       'item.itemDescription',
  //       'item.quantity',
  //       'item.reasonId',
  //       'item.itemTypeId',
  //       'item.itemRefTag',
  //       'item.inspectorAttachmentId',
  //       'item.storekeeperAttachmentId',
  //       'item.vendorId',
  //       'item.warehouseId',
  //       'item.rowId',
  //       'item.shelfId',
  //       'item.sectionId',
  //       'item.storeVerify',
  //       'item.allCheck',
  //     ])
  //     .orderBy(`CASE WHEN reason.reasonName = 'Move to main' THEN 0 ELSE 1 END`)
  //     .addOrderBy('reason.reasonName', 'ASC');

  //   const result = await qb.getOne();

  //   return {
  //     message: result
  //       ? 'Log details fetched successfully'
  //       : 'No log found for given id',
  //     data: result ?? {},
  //   };
  // }


  // async updateLogDetailsHeadSection(
  //   id: string,
  //   dto: UpdateInspectorlogDto,
  //   files: { attachment?: Express.Multer.File[] },
  //   user: any,
  // ) {
  //   console.log("dfsfsdf", dto)
  //   // 🔹 Check if log exists
  //   const existingLog = await this.newlogsRepository.findOne({
  //     where: { id, isDeleted: false },
  //     relations: ['items'],
  //   });

  //   if (!existingLog) {
  //     throw new BadRequestException('Log not found');
  //   }

  //   // 🔹 Update log entity fields
  //   await this.newlogsRepository.update(
  //     { id },
  //     {
  //       userId: dto.id ?? existingLog.userId,
  //       date: dto.date ?? existingLog.date,
  //       name: dto.name ?? existingLog.name,
  //       nationality: dto.nationality ?? existingLog.nationality,
  //       storeId: dto.storeId ?? existingLog.storeId,
  //       portId: dto.portId ?? existingLog.portId,
  //       phoneNumber: dto.phoneNumber ?? existingLog.phoneNumber,
  //       // ...(files?.attachment?.[0] && {
  //       //   attachment: `uploaded_files/${files.attachment[0].filename}`,
  //       //   attachmentName: files.attachment[0].originalname,
  //       // }),
  //       // createdBy: user.loginId.id,
  //     },
  //   );

  //   // 🔹 Update items belonging to this log
  //   if (dto.items && dto.items.length > 0) {
  //     const items = existingLog.items;

  //     for (let i = 0; i < items.length; i++) {
  //       const item = items[i];
  //       const itemDto = dto.items[i];
  //       // const itemFile = files?.itemAttachments?.[i];

  //       if (!itemDto) continue; // skip if not provided in request

  //       await this.itemdetailsRepository.update(
  //         { id: item.id, logId: id }, // ✅ update item row by logId + item.id
  //         {
  //           itemDescription: itemDto.itemDescription ?? item.itemDescription,
  //           quantity: itemDto.quantity ?? item.quantity,
  //           // ...(itemFile && {
  //           //   attachment: `uploaded_files/${itemFile.filename}`,
  //           //   attachmentName: itemFile.originalname,
  //           // }),
  //         },
  //       );
  //     }
  //   }

  //   // 🔹 Return updated log with items
  //   const updatedLog = await this.newlogsRepository.findOne({
  //     where: { id },
  //     relations: ['items', 'port', 'store', 'createdByUser'],
  //   });

  //   return {
  //     message: 'Log updated successfully',
  //     data: updatedLog,
  //   };
  // }

  // async updateLogDetails(
  //   id: string,
  //   dto: UpdateInspectorlogDto,
  //   files: any,
  //   user: any,
  // ) {
  //   // 🔹 Handle log-level attachment
  //   const logFile = files?.attachment?.[0];
  //   const logAttachment = logFile ? `uploaded_files/${logFile.filename}` : undefined;

  //   // 🔹 Update main log
  //   await this.newlogsRepository.update(id, {
  //     date: dto.date,
  //     name: dto.name,
  //     nationality: dto.nationality,
  //     storeId: dto.storeId,
  //     phoneNumber: dto.phoneNumber,
  //     portId: dto.portId,
  //     ...(logAttachment !== undefined && { attachment: logAttachment }),
  //     ...(logFile?.originalname && { attachmentName: logFile.originalname }),
  //     updatedAt: new Date(),
  //   });

  //   // 🔹 Fetch updated log
  //   const log = await this.newlogsRepository.findOne({
  //     where: { id },
  //     relations: ['items'],
  //   });

  //   if (!log) throw new Error('Log not found');

  //   // 🔹 Normalize items
  //   let items: any[] = [];
  //   if (dto.items) {
  //     if (typeof dto.items === 'string') {
  //       try {
  //         items = JSON.parse(dto.items);
  //       } catch (err) {
  //         throw new Error('Invalid items format');
  //       }
  //     } else {
  //       items = dto.items;
  //     }
  //   }

  //   // 🔹 Handle items
  //   if (items && items.length > 0) {
  //     // Base count for generating itemRefTag (sirf naye items ke liye)
  //     let itemCount = await this.itemdetailsRepository.count();

  //     for (const itemDto of items) {
  //       if (itemDto.id) {
  //         // ✅ Update existing item
  //         await this.itemdetailsRepository.update(
  //           { id: itemDto.id, logId: log.id },
  //           {
  //             itemDescription: itemDto.itemDescription,
  //             quantity: itemDto.quantity,
  //             reasonId: itemDto.reasonId,
  //             vendorId: itemDto.vendorId || null,
  //             itemTypeId: itemDto.itemTypeId,
  //             inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
  //             storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
  //             storeVerify: itemDto.storeVerify,
  //             allCheck: itemDto.allCheck,
  //             warehouseId: itemDto.warehouseTypeId ?? null,
  //             rowId: itemDto.rowTypeId ?? null,
  //             shelfId: itemDto.shelfTypeId ?? null,
  //             sectionId: itemDto.sectionTypeId ?? null,
  //             capacity: itemDto.quantity ? itemDto.quantity * 10 : null,
  //             updatedBy: user.loginId.id,
  //             updatedAt: new Date(),
  //           },
  //         );
  //       } else {
  //         // ✅ Insert new item
  //         itemCount++;
  //         const itemRefTag = await this.generateItemRefTag(itemCount);

  //         const newItem = this.itemdetailsRepository.create({
  //           logId: log.id,
  //           itemDescription: itemDto.itemDescription,
  //           quantity: itemDto.quantity,
  //           reasonId: itemDto.reasonId,
  //           vendorId: itemDto.vendorId || null,
  //           itemTypeId: itemDto.itemTypeId,
  //           itemRefTag,
  //           createdBy: user.loginId.id,
  //           updatedBy: user.loginId.id,
  //           inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
  //           storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
  //           storeVerify: itemDto.storeVerify,
  //           allCheck: itemDto.allCheck,
  //           warehouseId: itemDto.warehouseTypeId ?? null,
  //           rowId: itemDto.rowTypeId ?? null,
  //           shelfId: itemDto.shelfTypeId ?? null,
  //           sectionId: itemDto.sectionTypeId ?? null,
  //           capacity: itemDto.quantity ? itemDto.quantity * 10 : null,
  //         });

  //         await this.itemdetailsRepository.save(newItem);
  //       }
  //     }
  //   }

  //   return { message: 'Log updated successfully', data: log };
  // }

  async getLogDetailsById(id: string, req: any) {
    console.log("idss", id)
    const qb = this.newlogsRepository
      .createQueryBuilder('log')
      .leftJoinAndSelect(
        'log.items',
        'item',
        'item.isDeleted = :itemDeleted',
        { itemDeleted: false }
      )
      .leftJoin('log.port', 'port')
      .leftJoin('log.store', 'store')
      .leftJoin('log.createdByUser', 'user')
      .leftJoin('item.reasonIds', 'reason')

      // 👇 Join attachments
      .leftJoin('item.inspectorAttachmentIds', 'inspectorAttachment')
      .leftJoin('item.storekeeperAttachmentIds', 'storekeeperAttachment')

      .where('log.id = :id', { id })
      .andWhere('log.isDeleted = :isDeleted', { isDeleted: false })
      .select([
        // 🔹 Log fields
        'log.id',
        'log.date',
        'log.name',
        'log.nationality',
        'log.phoneNumber',
        'log.Storestatus',
        'log.HeadSectionstatus',
        'log.userId',
        'log.attachment',
        'log.attachmentName',
        'log.reason',
        'log.logRefNo',

        // 🔹 User
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.personalEmail',

        // 🔹 Port / Store
        'port.id',
        'port.portName',
        'store.id',
        'store.portName',

        // 🔹 Item fields
        'item.id',
        'item.itemDescription',
        'item.quantity',
        'item.reasonId',
        'item.itemTypeId',
        'item.itemRefTag',
        'item.inspectorAttachmentId',
        'item.storekeeperAttachmentId',
        'item.vendorId',
        'item.warehouseId',
        'item.rowId',
        'item.shelfId',
        'item.sectionId',
        'item.storeVerify',
        'item.allCheck',

        // 🔹 Attachment fields
        'inspectorAttachment.id',
        'inspectorAttachment.attachmentName',
        'inspectorAttachment.attachmentPath',

        'storekeeperAttachment.id',
        'storekeeperAttachment.attachmentName',
        'storekeeperAttachment.attachmentPath',
      ])
      .orderBy(
        `CASE WHEN reason.reasonName = 'Move to main' THEN 0 ELSE 1 END`
      )
      .addOrderBy('reason.reasonName', 'ASC');

    const result = await qb.getOne();

    // 🔹 Format response to rename fields
    if (result?.items?.length) {
      result.items = result.items.map((item: any) => ({
        ...item,
        inspectorAttachmentName: item.inspectorAttachmentIds?.attachmentName ?? null,
        inspectorAttachmentUrl: item.inspectorAttachmentIds?.attachmentPath ?? null,
        storekeeperAttachmentName: item.storekeeperAttachmentIds?.attachmentName ?? null,
        storekeeperAttachmentUrl: item.storekeeperAttachmentIds?.attachmentPath ?? null,
      }));
    }

    return {
      message: result
        ? 'Log details fetched successfully'
        : 'No log found for given id',
      data: result ?? {},
    };
  }


  async updateLogDetails(
    id: string,
    dto: UpdateInspectorlogDto,
    files: any,
    user: any,
  ) {
    // 🔹 Handle log-level attachment
    const logFile = files?.attachment?.[0];
    const logAttachment = logFile ? `uploaded_files/${logFile.filename}` : undefined;

    // 🔹 Prepare update object
    const logUpdateData: any = {
      date: dto.date,
      name: dto.name,
      nationality: dto.nationality,
      storeId: dto.storeId,
      phoneNumber: dto.phoneNumber,
      portId: dto.portId,
      ...(logAttachment !== undefined && { attachment: logAttachment }),
      ...(logFile?.originalname && { attachmentName: logFile.originalname }),
      // updatedAt: new Date(),
    };

    // ✅ Role-based StoreStatus update
    if (user.loginId.role?.role === 'Inspector') {
      logUpdateData.Storestatus = ApprovalStatus.PENDING;  // 🔹 match entity property
    }

    // 🔹 Update main log
    await this.newlogsRepository.update(id, logUpdateData);

    // 🔹 Fetch updated log
    const log = await this.newlogsRepository.findOne({
      where: { id },
      relations: ['items'],
    });

    if (!log) throw new Error('Log not found');

    // 🔹 Normalize items
    let items: any[] = [];
    if (dto.items) {
      if (typeof dto.items === 'string') {
        try {
          items = JSON.parse(dto.items);
        } catch (err) {
          throw new Error('Invalid items format');
        }
      } else {
        items = dto.items;
      }
    }

    // 🔹 Handle items
    if (items && items.length > 0) {
      let itemCount = await this.itemdetailsRepository.count();

      for (const itemDto of items) {
        if (itemDto.id) {
          // ✅ Update existing item
          // await this.itemdetailsRepository.update(
          //   { id: itemDto.id, logId: log.id },
          //   {
          //     itemDescription: itemDto.itemDescription,
          //     quantity: itemDto.quantity,
          //     reasonId: itemDto.reasonId,
          //     vendorId: itemDto.vendorId || null,
          //     itemTypeId: itemDto.itemTypeId,
          //     inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
          //     storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
          //     storeVerify: itemDto.storeVerify,
          //     allCheck: itemDto.allCheck,
          //     warehouseId: itemDto.warehouseTypeId && itemDto.warehouseTypeId.trim() !== ''
          //       ? itemDto.warehouseTypeId
          //       : null,
          //     rowId: itemDto.rowTypeId && itemDto.rowTypeId.trim() !== ''
          //       ? itemDto.rowTypeId
          //       : null,
          //     shelfId: itemDto.shelfTypeId && itemDto.shelfTypeId.trim() !== ''
          //       ? itemDto.shelfTypeId
          //       : null,
          //     sectionId: itemDto.sectionTypeId && itemDto.sectionTypeId.trim() !== ''
          //       ? itemDto.sectionTypeId
          //       : null,
          //     capacity: itemDto.quantity ? itemDto.quantity * 10 : null,
          //     updatedBy: user.loginId.id,
          //   },
          // );

          await this.itemdetailsRepository.update(
            { id: itemDto.id, logId: log.id },
            {
              itemDescription: itemDto.itemDescription,
              quantity: itemDto.quantity,
              reasonId: itemDto.reasonId && itemDto.reasonId.trim() !== '' ? itemDto.reasonId : null,
              vendorId: itemDto.vendorId && itemDto.vendorId.trim() !== '' ? itemDto.vendorId : null,
              itemTypeId: itemDto.itemTypeId && itemDto.itemTypeId.trim() !== '' ? itemDto.itemTypeId : null,
              inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
              storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
              storeVerify: itemDto.storeVerify,
              allCheck: itemDto.allCheck,
              warehouseId: itemDto.warehouseTypeId && itemDto.warehouseTypeId.trim() !== '' ? itemDto.warehouseTypeId : null,
              rowId: itemDto.rowTypeId && itemDto.rowTypeId.trim() !== '' ? itemDto.rowTypeId : null,
              shelfId: itemDto.shelfTypeId && itemDto.shelfTypeId.trim() !== '' ? itemDto.shelfTypeId : null,
              sectionId: itemDto.sectionTypeId && itemDto.sectionTypeId.trim() !== '' ? itemDto.sectionTypeId : null,
              capacity: itemDto.quantity ? itemDto.quantity * 10 : null,
              updatedBy: user.loginId.id,
            },
          );


        } else {
          // ✅ Insert new item
          itemCount++;
          const itemRefTag = await this.generateItemRefTag(itemCount);

          // const newItem = this.itemdetailsRepository.create({
          //   logId: log.id,
          //   itemDescription: itemDto.itemDescription,
          //   quantity: itemDto.quantity,
          //   reasonId: itemDto.reasonId,
          //   vendorId: itemDto.vendorId || null,
          //   itemTypeId: itemDto.itemTypeId,
          //   itemRefTag,
          //   createdBy: user.loginId.id,
          //   updatedBy: user.loginId.id,
          //   inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
          //   storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
          //   storeVerify: itemDto.storeVerify,
          //   allCheck: itemDto.allCheck,
          //   warehouseId: itemDto.warehouseTypeId && itemDto.warehouseTypeId.trim() !== ''
          //     ? itemDto.warehouseTypeId
          //     : null,
          //   rowId: itemDto.rowTypeId && itemDto.rowTypeId.trim() !== ''
          //     ? itemDto.rowTypeId
          //     : null,
          //   shelfId: itemDto.shelfTypeId && itemDto.shelfTypeId.trim() !== ''
          //     ? itemDto.shelfTypeId
          //     : null,
          //   sectionId: itemDto.sectionTypeId && itemDto.sectionTypeId.trim() !== ''
          //     ? itemDto.sectionTypeId
          //     : null,
          //   capacity: itemDto.quantity ? itemDto.quantity * 10 : null,
          // });

          const newItem = this.itemdetailsRepository.create({
            logId: log.id,
            itemDescription: itemDto.itemDescription,
            quantity: itemDto.quantity,
            reasonId: itemDto.reasonId && itemDto.reasonId.trim() !== '' ? itemDto.reasonId : null,
            vendorId: itemDto.vendorId && itemDto.vendorId.trim() !== '' ? itemDto.vendorId : null,
            itemTypeId: itemDto.itemTypeId && itemDto.itemTypeId.trim() !== '' ? itemDto.itemTypeId : null,
            itemRefTag,
            createdBy: user.loginId.id,
            updatedBy: user.loginId.id,
            inspectorAttachmentId: itemDto.inspectorAttachmentId || null,
            storekeeperAttachmentId: itemDto.storekeeperAttachmentId || null,
            storeVerify: itemDto.storeVerify,
            allCheck: itemDto.allCheck,
            warehouseId: itemDto.warehouseTypeId && itemDto.warehouseTypeId.trim() !== '' ? itemDto.warehouseTypeId : null,
            rowId: itemDto.rowTypeId && itemDto.rowTypeId.trim() !== '' ? itemDto.rowTypeId : null,
            shelfId: itemDto.shelfTypeId && itemDto.shelfTypeId.trim() !== '' ? itemDto.shelfTypeId : null,
            sectionId: itemDto.sectionTypeId && itemDto.sectionTypeId.trim() !== '' ? itemDto.sectionTypeId : null,
            capacity: itemDto.quantity ? itemDto.quantity * 10 : null,
          });

          await this.itemdetailsRepository.save(newItem);
        }
      }
    }

    return { message: 'Log updated successfully', data: log };
  }

  // async editStoreStatus(id: string, status: ApprovalStatus, user: any) {
  //   const log = await this.newlogsRepository.findOne({
  //     where: { id, isDeleted: false },
  //   });

  //   if (!log) {
  //     throw new NotFoundException('Log not found');
  //   }

  //   // ✅ Build dynamic update payload
  //   const updatePayload: any = {
  //     updatedAt: new Date(),
  //   };

  //   if (user.loginId.role.role === 'Storekeeper') {
  //     updatePayload.Storestatus = status;
  //   } else if (user.loginId.role.role === 'Head Section') {
  //     updatePayload.HeadSectionstatus = status;
  //   } else {
  //     throw new ForbiddenException(
  //       'You are not allowed to update log status for this role',
  //     );
  //   }

  //   // 🔹 Perform update
  //   await this.newlogsRepository.update({ id }, updatePayload);

  //   const updatedLog = await this.newlogsRepository.findOne({
  //     where: { id },
  //     relations: ['items', 'port', 'store', 'createdByUser'],
  //   });

  //   return {
  //     message: `Log status updated successfully for ${user.loginId.role.role}`,
  //     data: updatedLog,
  //   };
  // }

  //   async editStoreStatus(id: string, status: ApprovalStatus, user: any) {
  //   const log = await this.newlogsRepository.findOne({
  //     where: { id, isDeleted: false },
  //   });

  //   if (!log) {
  //     throw new NotFoundException('Log not found');
  //   }

  //   // ✅ Build dynamic update payload
  //   const updatePayload: any = {
  //     updatedAt: new Date(),
  //   };

  //   if (user.loginId.role.role === 'Storekeeper') {
  //     if (status === 'Approved') {
  //       // 🔹 Check if all items of this log have allCheck = true
  //       const uncheckedItems = await this.itemdetailsRepository.count({
  //         where: { logId: id, allCheck: false },
  //       });

  //       if (uncheckedItems > 0) {
  //         throw new ForbiddenException(
  //           'Please mark all items as checked before approving',
  //         );
  //       }
  //     }

  //     updatePayload.Storestatus = status;
  //   } else if (user.loginId.role.role === 'Head Section') {
  //     updatePayload.HeadSectionstatus = status;
  //   } else {
  //     throw new ForbiddenException(
  //       'You are not allowed to update log status for this role',
  //     );
  //   }

  //   // 🔹 Perform update
  //   await this.newlogsRepository.update({ id }, updatePayload);

  //   const updatedLog = await this.newlogsRepository.findOne({
  //     where: { id },
  //     relations: ['items', 'port', 'store', 'createdByUser'],
  //   });

  //   return {
  //     message: `Log status updated successfully for ${user.loginId.role.role}`,
  //     data: updatedLog,
  //   };
  // }

  async editStoreStatus(id: string, status: ApprovalStatus, user: any) {
    const log = await this.newlogsRepository.findOne({
      where: { id, isDeleted: false },
      relations: ['items'], // include items
    });

    if (log) {
      log.items = log.items.filter(item => !item.isDeleted);
    }



    if (!log) {
      throw new NotFoundException('Log not found');
    }

    const updatePayload: any = {
      updatedAt: new Date(),
    };

    // ✅ Storekeeper role
    // if (user.loginId.role.role === 'Storekeeper') {
    //   if (status === ApprovalStatus.APPROVED) {
    //     const uncheckedItems = await this.itemdetailsRepository.count({
    //       where: { logId: id, allCheck: false, isDeleted: false },
    //     });
    //     console.log("fdsfsd", uncheckedItems)
    //     if (uncheckedItems > 0) {
    //       throw new ForbiddenException(
    //         'Please mark all items as checked before approving',
    //       );
    //     }
    //   }

    //   updatePayload.Storestatus = status;
    // }

    if (user.loginId.role.role === 'Storekeeper') {
      if (status === ApprovalStatus.APPROVED) {
        const uncheckedItems = await this.itemdetailsRepository.count({
          where: { logId: id, allCheck: false, isDeleted: false },
        });

        if (uncheckedItems > 0) {
          throw new ForbiddenException(
            'Please mark all items as checked before approving',
          );
        }

        updatePayload.Storestatus = status;

        const currentLog = await this.newlogsRepository.findOne({
          where: { id },
          select: ['HeadSectionstatus'],
        });

        if (currentLog?.HeadSectionstatus === 'Declined') {
          updatePayload.HeadSectionstatus = 'Pending';
        }
      }
      else if (status === ApprovalStatus.DECLINED) {
        // ✅ Jab declined bheja jaye to direct update ho
        updatePayload.Storestatus = status;
      }
    }



    // ✅ Head Section role
    else if (user.loginId.role.role === 'Head Section') {
      if (status === ApprovalStatus.APPROVED) {
        const moveReason = await this.reasonMasterRepository.findOne({
          where: { reasonName: 'Move to main' },
        });

        if (!moveReason) {
          throw new NotFoundException('Reason "Move to main" not found');
        }

        // 🔹 Filter only "Move to main" items
        const moveItems = log.items.filter(
          (item) => item.reasonId === moveReason.id,
        );

        // 🔹 Group items by sectionId
        const sectionCapacities: Record<string, number> = {};
        const sectionIds = moveItems.map((i) => i.sectionId);

        if (sectionIds.length > 0) {
          const sections = await this.sectionRepository.findByIds(sectionIds);

          for (const item of moveItems) {
            if (!item.sectionId) {
              throw new BadRequestException(
                `Item ${item.id} does not have a section assigned`,
              );
            }

            const section = sections.find((s) => s.id === item.sectionId);
            if (!section) {
              throw new NotFoundException(`Section ${item.sectionId} not found`);
            }

            const sectionCapacity = Number(section.capacity);
            const currentUsed =
              sectionCapacities[section.id] ?? Number(section.usedCapacity);
            const itemCapacity = Number(item.capacity);

            const newUsed = currentUsed + itemCapacity;

            if (newUsed > sectionCapacity) {
              throw new ForbiddenException(
                `Not enough capacity in section ${section.id}. Available: ${sectionCapacity - currentUsed}, Required: ${itemCapacity}`,
              );
            }

            // Store updated value in memory (not DB yet)
            sectionCapacities[section.id] = newUsed;
          }

          // 🔹 Perform all updates after validation
          for (const [sectionId, newUsed] of Object.entries(sectionCapacities)) {
            await this.sectionRepository.update(
              { id: sectionId },
              { usedCapacity: newUsed },
            );
          }
        }

        // ✅ Head Section approved
        updatePayload.HeadSectionstatus = status;
      }
      else if (status === ApprovalStatus.DECLINED) {
        // ✅ Head Section declined
        updatePayload.HeadSectionstatus = status;
      }
    }


    // ❌ Any other role
    else {
      throw new ForbiddenException(
        'You are not allowed to update log status for this role',
      );
    }

    // ✅ Save log status update
    await this.newlogsRepository.update({ id }, updatePayload);

    const updatedLog = await this.newlogsRepository.findOne({
      where: { id },
      relations: ['items', 'port', 'store', 'createdByUser'],
    });

    return {
      message: `Log status updated successfully for ${user.loginId.role.role}`,
      data: updatedLog,
    };
  }




  async addImage(
    files: any,
    itemIndex: number,
    user: any,
  ): Promise<ItemAttachmentEntity> {
    try {
      console.log('filess11', files);
      console.log('itemIndex', itemIndex);
      console.log('user', user.loginId.role.role);

      if (!files?.itemAttachments || files.itemAttachments.length === 0) {
        throw new BadRequestException('No file uploaded');
      }

      const file = files.itemAttachments[0];

      const newAttachment = this.itemattachmentRepository.create({
        attachmentName: file.originalname,
        attachmentPath: file.path,
        roleType: user.loginId.role.role,
        createdBy: user.loginId.id,
        itemIndex: itemIndex ? String(itemIndex) : null,   // ✅ convert to string
      });

      const saved = await this.itemattachmentRepository.save(newAttachment);

      return saved; // ✅ returning inserted record
    } catch (error) {
      throw new BadRequestException(error.message || 'Error saving attachment');
    }
  }

  async deleteItems(id: string): Promise<any> {
    try {
      const item = await this.itemdetailsRepository.findOne({
        where: { id: id, isDeleted: false },
      });

      if (item) {
        await this.itemdetailsRepository.update(item.id, { isDeleted: true });

        return {
          code: HttpStatus.OK,
          message: 'items Deleted successfully!',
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

}
