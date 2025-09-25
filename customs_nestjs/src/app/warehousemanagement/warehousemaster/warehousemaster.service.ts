/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/prefer-promise-reject-errors */
import { Inject, Injectable, Logger } from '@nestjs/common';
import { CreateWarehousemasterDto } from './dto/create-warehousemaster.dto';
import { UpdateWarehousemasterDto } from './dto/update-warehousemaster.dto';
import { Repository } from 'typeorm';
import { WarehousemasterEntity } from './entities/warehousemaster.entity';
import { RowMasterEntity } from './entities/rowmaster.entity';
import { ShelfmasterEntity } from './entities/shelf.entity';
import { SectionmasterEntity } from './entities/section.entity';
import * as fs from 'fs';
import * as path from 'path';
import * as csvParser from 'csv-parser';
import { ItemsEntity } from 'src/app/logmanagement/inspectorlog/entities/itemdetails.entity';
@Injectable()
export class WarehousemasterService {
  constructor(
    @Inject('WAREHOUSEMASTER_REPOSITORY')
    private readonly warehouseRepo: Repository<WarehousemasterEntity>,
    @Inject('ROWMASTER_REPOSITORY')
    private readonly rowRepo: Repository<RowMasterEntity>,
    @Inject('SHELFMASTER_REPOSITORY')
    private readonly shelfRepo: Repository<ShelfmasterEntity>,
    @Inject('SECTIONMASTER_REPOSITORY')
    private readonly sectionRepo: Repository<SectionmasterEntity>,
    @Inject('ITEMSDETAILS_REPOSITORY')
    private readonly itemsRepository: Repository<ItemsEntity>,
  ) { }

  async importFromCsv(filePath: string) {
    console.log("222", filePath)
    const results: any[] = [];
    console.log('1111', filePath);
    return new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csvParser())
        .on('data', (row) => results.push(row))
        .on('end', async () => {
          try {
            // Step 1: Insert all data
            for (const data of results) {
              // ✅ Warehouse
              let warehouse = await this.warehouseRepo.findOne({
                where: { warehousename: data.warehousename },
              });
              if (!warehouse) {
                warehouse = this.warehouseRepo.create({
                  warehousename: data.warehousename,
                  address: data.address,
                  capacity: 0,
                  usedCapacity: 0,
                });
                await this.warehouseRepo.save(warehouse);
              }

              // ✅ Row
              let row = await this.rowRepo.findOne({
                where: { rowname: data.rowname, warehouseId: warehouse.id },
              });
              if (!row) {
                row = this.rowRepo.create({
                  rowname: data.rowname,
                  warehouseId: warehouse.id,
                  capacity: 0,
                  usedCapacity: 0,
                });
                await this.rowRepo.save(row);
              }

              // ✅ Shelf
              let shelf = await this.shelfRepo.findOne({
                where: { shelfname: data.shelfname, rowId: row.id },
              });
              if (!shelf) {
                shelf = this.shelfRepo.create({
                  shelfname: data.shelfname,
                  rowId: row.id,
                  capacity: 0,
                  usedCapacity: 0,
                });
                await this.shelfRepo.save(shelf);
              }

              // ✅ Section
              let section = await this.sectionRepo.findOne({
                where: { sectionname: data.sectionname, shelfId: shelf.id },
              });
              if (!section) {
                section = this.sectionRepo.create({
                  sectionname: data.sectionname,
                  shelfId: shelf.id,
                  capacity: Number(data.capacity) || 0,
                  usedCapacity: 0,
                });
                await this.sectionRepo.save(section);
              }
            }

            // Step 2: Update capacities from bottom to top
            const warehouses = await this.warehouseRepo.find();
            for (const warehouse of warehouses) {
              const rows = await this.rowRepo.find({ where: { warehouseId: warehouse.id } });

              let warehouseTotal = 0;
              for (const row of rows) {
                const shelves = await this.shelfRepo.find({ where: { rowId: row.id } });

                let rowTotal = 0;
                for (const shelf of shelves) {
                  const sections = await this.sectionRepo.find({ where: { shelfId: shelf.id } });

                  const shelfTotal = sections.reduce((sum, s) => sum + (s.capacity || 0), 0);
                  shelf.capacity = shelfTotal;
                  await this.shelfRepo.save(shelf);

                  rowTotal += shelfTotal;
                }

                row.capacity = rowTotal;
                await this.rowRepo.save(row);

                warehouseTotal += rowTotal;
              }

              warehouse.capacity = warehouseTotal;
              await this.warehouseRepo.save(warehouse);
            }

            Logger.log('CSV Import Successful ✅');
            resolve({ message: 'CSV data imported successfully with capacities distributed' });
          } catch (error) {
            reject(error);
          } finally {
            fs.unlinkSync(filePath); // remove temp file
          }
        });
    });
  }


  async getWarehouseDetails(req: any) {
    console.log("req in service", req.loginId.id);
    const users = await this.warehouseRepo.find({
      where: {
        isDeleted: false,
      },
      // order: { createdAt: 'DESC' },
    });

    return {
      message: users.length
        ? 'Warehouse details fetched successfully'
        : 'No data found',
      data: users,
    };
  }

  async getWarehouseRowDetails(req: any, id: string) {
    console.log("req in service", req.loginId.id);
    const users = await this.rowRepo.find({
      where: {
        warehouseId: id,
        isDeleted: false,
      },
      // order: { createdAt: 'DESC' },
    });

    return {
      message: users.length
        ? 'Row details fetched successfully'
        : 'No data found',
      data: users,
    };
  }

  async getWarehouseShelfDetails(req: any, id: string) {
    console.log("req in service", req.loginId.id);
    const users = await this.shelfRepo.find({
      where: {
        rowId: id,
        isDeleted: false,
      },
      // order: { createdAt: 'DESC' },
    });

    return {
      message: users.length
        ? 'Shelf details fetched successfully'
        : 'No data found',
      data: users,
    };
  }

  async getWarehouseSectionDetails(req: any, id: string) {
    console.log("req in service", req.loginId.id);
    const users = await this.sectionRepo.find({
      where: {
        shelfId: id,
        isDeleted: false,
      },
      // order: { createdAt: 'DESC' },
    });

    return {
      message: users.length
        ? 'Section details fetched successfully'
        : 'No data found',
      data: users,
    };
  }

  // async warehouseLisitngDetails(user: any) {
  //   // ✅ Fetch all warehouses
  //   const warehouses = await this.warehouseRepo.find();
  //   console.log("warehosue11", warehouses)
  //   const results: any[] = [];

  //   for (const warehouse of warehouses) {
  //     // ✅ Sum of usedCapacity from all sections under this warehouse
  //     const usedCapacityResult = await this.sectionRepo
  //       .createQueryBuilder('section')
  //       .innerJoin('section.shelf', 'shelf')
  //       .innerJoin('shelf.row', 'row')
  //       .where('row.warehouseId = :warehouseId', { warehouseId: warehouse.id })
  //       .select('COALESCE(SUM(section.usedCapacity), 0)', 'totalUsedCapacity')
  //       .getRawOne();

  //     const totalUsedCapacity = Number(usedCapacityResult?.totalUsedCapacity || 0);

  //     // ✅ Remaining capacity
  //     const remainingCapacity = warehouse.capacity - totalUsedCapacity;

  //     // ✅ Count items stored in this warehouse
  //     const totalItems = await this.itemsRepository.count({
  //       where: { warehouseId: warehouse.id, isDeleted:false },
  //     });
  //     console.log("totla11", totalItems)
  //     // ✅ Push correct response object
  //     results.push({
  //       id: warehouse.id,
  //       warehousename: warehouse.warehousename,
  //       address: warehouse.address,
  //       totalCapacity: warehouse.capacity,
  //       remainingCapacity: remainingCapacity < 0 ? 0 : remainingCapacity,
  //       totalItems,
  //     });
  //   }
  //   console.log("res11", results)
  //   return {
  //     message: 'Warehouse Listing Details fetched successfully',
  //     data: results,
  //   };
  // }

  // async warehouseLisitngDetails(user: any) {
  //   // ✅ Fetch only active warehouses
  //   const warehouses = await this.warehouseRepo.find({
  //     where: { isDeleted: false },
  //   });

  //   const results: any[] = [];

  //   for (const warehouse of warehouses) {
  //     // ✅ Sum of usedCapacity from all non-deleted sections under this warehouse
  //     const usedCapacityResult = await this.sectionRepo
  //       .createQueryBuilder('section')
  //       .innerJoin('section.shelf', 'shelf', 'shelf.isDeleted = :shelfDeleted', { shelfDeleted: false })
  //       .innerJoin('shelf.row', 'row', 'row.isDeleted = :rowDeleted', { rowDeleted: false })
  //       .where('row.warehouseId = :warehouseId', { warehouseId: warehouse.id })
  //       .andWhere('section.isDeleted = :sectionDeleted', { sectionDeleted: false })
  //       .select('COALESCE(SUM(section.usedCapacity), 0)', 'totalUsedCapacity')
  //       .getRawOne();

  //     const totalUsedCapacity = Number(usedCapacityResult?.totalUsedCapacity || 0);

  //     // ✅ Remaining capacity
  //     const remainingCapacity = warehouse.capacity - totalUsedCapacity;

  //     // ✅ Count only active items stored in this warehouse
  //     const totalItems = await this.itemsRepository.count({
  //       where: { warehouseId: warehouse.id, isDeleted: false },
  //     });

  //     // ✅ Push correct response object
  //     results.push({
  //       id: warehouse.id,
  //       warehousename: warehouse.warehousename,
  //       address: warehouse.address,
  //       totalCapacity: warehouse.capacity,
  //       remainingCapacity: remainingCapacity < 0 ? 0 : remainingCapacity,
  //       totalItems,
  //     });
  //   }

  //   return {
  //     message: 'Warehouse Listing Details fetched successfully',
  //     data: results,
  //   };
  // }

  async warehouseLisitngDetails(user: any) {
    // ✅ Fetch only active warehouses
    const warehouses = await this.warehouseRepo.find({
      where: { isDeleted: false },
    });

    const results: any[] = [];

    for (const warehouse of warehouses) {
      // ✅ Sum of usedCapacity from all non-deleted sections under this warehouse
      const usedCapacityResult = await this.sectionRepo
        .createQueryBuilder('section')
        .innerJoin('section.shelf', 'shelf', 'shelf.isDeleted = :shelfDeleted', { shelfDeleted: false })
        .innerJoin('shelf.row', 'row', 'row.isDeleted = :rowDeleted', { rowDeleted: false })
        .where('row.warehouseId = :warehouseId', { warehouseId: warehouse.id })
        .andWhere('section.isDeleted = :sectionDeleted', { sectionDeleted: false })
        .select('COALESCE(SUM(section.usedCapacity), 0)', 'totalUsedCapacity')
        .getRawOne();

      const totalUsedCapacity = Number(usedCapacityResult?.totalUsedCapacity || 0);

      // ✅ Remaining capacity
      const remainingCapacity = warehouse.capacity - totalUsedCapacity;

      // ✅ Count only approved & valid items in this warehouse
      const totalItems = await this.itemsRepository
        .createQueryBuilder('item')
        .innerJoin('item.log', 'log')
        .where('item.warehouseId = :warehouseId', { warehouseId: warehouse.id })
        .andWhere('item.isDeleted = false')
        .andWhere('log.HeadSectionstatus = :headApproved', { headApproved: 'Approved' })
        .andWhere('log.Storestatus = :storeApproved', { storeApproved: 'Approved' })
        .andWhere('item.rowId IS NOT NULL')
        .andWhere('item.shelfId IS NOT NULL')
        .andWhere('item.sectionId IS NOT NULL')
        .getCount();

      // ✅ Push correct response object
      results.push({
        id: warehouse.id,
        warehousename: warehouse.warehousename,
        address: warehouse.address,
        totalCapacity: warehouse.capacity,
        remainingCapacity: remainingCapacity < 0 ? 0 : remainingCapacity,
        totalItems,
      });
    }

    return {
      message: 'Warehouse Listing Details fetched successfully',
      data: results,
    };
  }




  // async warehouseItemsDetails(user: any, warehouseId: string) {
  //   // ✅ Fetch all items that belong to this warehouse
  //   const items = await this.itemsRepository.find({
  //     where: { warehouseId, isDeleted: false },
  //     relations: ['rowIds', 'shelfIds', 'sectionIds'], // 👈 correct relation names
  //   });

  //   if (!items || items.length === 0) {
  //     return {
  //       message: 'No items found in this warehouse',
  //       data: [],
  //     };
  //   }

  //   // ✅ Format response with row/shelf/section details
  //   const formattedItems = items.map((item) => ({
  //     id: item.id,
  //     itemDescription: item.itemDescription,
  //     quantity: item.quantity,
  //     capacity: item.capacity,
  //     itemRefTag: item.itemRefTag,
  //     reasonId: item.reasonId,
  //     vendorId: item.vendorId,
  //     itemTypeId: item.itemTypeId,
  //     row: item.rowIds ? { id: item.rowIds.id, name: item.rowIds.rowname } : null,
  //     shelf: item.shelfIds
  //       ? { id: item.shelfIds.id, name: item.shelfIds.shelfname }
  //       : null,
  //     section: item.sectionIds
  //       ? { id: item.sectionIds.id, name: item.sectionIds.sectionname }
  //       : null,
  //   }));

  //   return {
  //     message: 'Warehouse items fetched successfully',
  //     data: formattedItems,
  //   };
  // }

  async warehouseItemsDetails(user: any, warehouseId: string) {
    // ✅ Fetch all approved items that belong to this warehouse
    const items = await this.itemsRepository
      .createQueryBuilder('item')
      .innerJoinAndSelect('item.rowIds', 'row')
      .innerJoinAndSelect('item.shelfIds', 'shelf')
      .innerJoinAndSelect('item.sectionIds', 'section')
      .innerJoin('item.log', 'log') // join with parent log
      .where('item.warehouseId = :warehouseId', { warehouseId })
      .andWhere('item.isDeleted = false')
      .andWhere('log.HeadSectionstatus = :headApproved', { headApproved: 'Approved' })
      .andWhere('log.Storestatus = :storeApproved', { storeApproved: 'Approved' })
      .andWhere('item.rowId IS NOT NULL')
      .andWhere('item.shelfId IS NOT NULL')
      .andWhere('item.sectionId IS NOT NULL')
      .orderBy('log.createdAt', 'ASC')
      .getMany();

    if (!items || items.length === 0) {
      return {
        message: 'No approved items found in this warehouse',
        data: [],
      };
    }

    // ✅ Format response with row/shelf/section details
    const formattedItems = items.map((item) => ({
      id: item.id,
      itemDescription: item.itemDescription,
      quantity: item.quantity,
      capacity: item.capacity,
      itemRefTag: item.itemRefTag,
      reasonId: item.reasonId,
      vendorId: item.vendorId,
      itemTypeId: item.itemTypeId,
      row: item.rowIds ? { id: item.rowIds.id, name: item.rowIds.rowname } : null,
      shelf: item.shelfIds ? { id: item.shelfIds.id, name: item.shelfIds.shelfname } : null,
      section: item.sectionIds ? { id: item.sectionIds.id, name: item.sectionIds.sectionname } : null,
    }));

    return {
      message: 'Warehouse items fetched successfully',
      data: formattedItems,
    };
  }





}
