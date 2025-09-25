import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/app/environments/environment';

@Component({
  selector: 'app-add-logs',
  templateUrl: './add-logs.component.html',
  styleUrls: ['./add-logs.component.scss']
})
export class AddLogsComponent {
  userDetailsForm: FormGroup;
  logId: any
  userDetails: any
  getsinglelog: any = []
  SaveButton_hide: boolean = false
  Approved_DeclinedButton_show: boolean = false
  url = environment.servralUrl
  noimage: string = '/assets/noimage.jpg';

  Userdetails: any = [
    {
      "id": "28976543210",
      "name": "Mohammed Ali Khan",
      "nationality": "Qatar",
      "dob": "1995-07-15",
      "gender": "Male",
      "bloodGroup": "O+",
      "issueDate": "2020-07-15",
      "expiryDate": "2030-07-15",
      "profession": "Software Engineer",
      "employer": "Qatar Digital Solutions",
      "address": "Doha, Qatar",
      "phoneNumber": "+97455678901"
    },
    {
      "id": "28976543220",
      "name": "Mohammed Aabid Khan",
      "nationality": "Qatar",
      "dob": "1992-07-11",
      "gender": "Male",
      "bloodGroup": "A+",
      "issueDate": "2022-07-02",
      "expiryDate": "2034-07-02",
      "profession": "Engineer",
      "employer": "Qatar Textile",
      "address": "Doha, Qatar",
      "phoneNumber": "+97455678911"
    },
    {
      "id": "24976543210",
      "name": "Mohammed Razak Khan",
      "nationality": "Qatar",
      "dob": "1995-07-15",
      "gender": "Male",
      "bloodGroup": "O+",
      "issueDate": "2020-07-15",
      "expiryDate": "2030-07-15",
      "profession": "Software Engineer",
      "employer": "Qatar Digital Solutions",
      "address": "Doha, Qatar",
      "phoneNumber": "+97455678801"
    }
  ]

  get_reason: any = []
  get_itemtype: any = []
  getYesorNolabel: any = []
  get_allportdata: any = [];
  get_warehousedata: any = [];
  get_warehouserow: any = [];
  get_warehouseshelfdata: any = [];
  get_warehouse_section: any = [];
  get_vendortype: any = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authservice: AuthService,
    private toastr: ToastrService,
    private activateRoute: ActivatedRoute
  ) {
    this.userDetailsForm = this.fb.group({
      date: [new Date().toISOString().split('T')[0]],
      name: [''],
      nationality: [''],
      id: ['', Validators.required],
      storeId: ['', Validators.required],
      phoneNumber: [''],
      attachment: [null],
      portId: [null, Validators.required],
      items: this.fb.array([])
    });

    this.addItem();
  }


  ngOnInit(): void {
    this.userDetails = JSON.parse(localStorage.getItem("User Details") || '{}');
    console.log(this.userDetails, "userDetails");
    this.getreason();
    this.getItemtype();
    this.get_allport();
    this.get_warehouse();
    this.getVendortype();
    this.activateRoute.params.subscribe((params: any) => {
      console.log(params, "activatedroute");
      this.logId = params.id;
      if (this.logId) {
        this.getlogById(this.logId);
      }
    })
  }

  getreason() {
    this.authservice.get_reasonapi().subscribe((resp: any) => {
      this.get_reason = resp.data
    }, err => {
      console.log(err, "error");
    })
  }

  getItemtype() {
    this.authservice.get_itemtypeapi().subscribe((resp: any) => {
      this.get_itemtype = resp.data
    }, err => {
      console.log(err, "error");
    })
  }

  getVendortype() {
    this.authservice.get_vendortypeapi().subscribe((resp: any) => {
      this.get_vendortype = resp.data
    }, err => {
      console.log(err, "error");
    })
  }
  get items(): FormArray {
    return this.userDetailsForm.get('items') as FormArray;
  }

  getTodayDate(): string {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // Jan = 0
    const yyyy = today.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
  addItem(itemData?: any) {
    const itemGroup = this.fb.group({
      // Main fields
      itemDescription: [itemData?.itemDescription || ''],
      quantity: [itemData?.quantity || 0],
      reason: [itemData?.reasonId || ''],
      itemType: [itemData?.itemTypeId || ''],
      itemAttachments: [itemData?.inspectorAttachmentId || ''],
      id: [itemData?.id || ''],
      itemRefTag: [itemData?.itemRefTag || ''],

      // Condition fields
      destroydata: [itemData?.destroydata || ''],
      yesornolabel: [itemData?.yesornolabel || ''],
      checkedvalue_YesNo: [itemData?.checkedvalue_YesNo || itemData?.storeVerify == true ? true : false],
      storekeeperAttachmentId: [itemData?.storekeeperAttachmentId || ''],

      // Extra conditional dropdowns
      warehouseTypeId: [itemData?.warehouseId || ''],
      rowTypeId: [itemData?.rowId || ''],
      shelfTypeId: [itemData?.shelfId || ''],
      sectionTypeId: [itemData?.sectionId || ''],
      vendorId: [itemData?.vendorId || ''],
      handoverYesNo: [itemData?.storeVerify || itemData?.storeVerify == true ? true : false || itemData?.storeVerify == 'true' ? true : false],
      allCheck: [itemData?.allCheck || false],
      inspectorAttachmentName : [itemData?.inspectorAttachmentName || ''],
      inspectorAttachmentUrl : [itemData?.inspectorAttachmentUrl || ''],
      storekeeperAttachmentName : [itemData?.storekeeperAttachmentName],
      storekeeperAttachmentUrl : [itemData?.storekeeperAttachmentUrl],
      // Notes ya aur extra fields future ke liye
      // notes: [itemData?.notes || '']
    });
    this.items.push(itemGroup);
  }

  removeItem(index: number, item: any) {
    console.log(index, item.value, "removeItem");
    this.items.removeAt(index);
    this.delete_singleitem(item?.value?.id)
  }

  delete_singleitem(id: any) {
    this.authservice.delete_itemapi(id).subscribe((resp: any) => {
      console.log(resp);
      this.toastr.error("Item delete Successfully!")
    }, err => {
      console.log(err, "err");

    })
  }

  onItemFileSelected(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      this.itemattachement_filesaved(file, index);
      console.log(`File selected for item ${index}:`, file);
    }
  }

  onWWSItemFileSelected(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      this.WWS_itemattachement_filesaved(file, index);
      console.log(`File selected for item ${index}:`, file);
    }
  }

  WWS_itemattachement_filesaved(file: File, index: any) {
    const formData = new FormData();
    formData.append('itemno', index)
    if (file instanceof File) {
      formData.append('itemAttachments', file, file.name)
    }
    this.authservice.post_attachmentitem(formData).subscribe((resp: any) => {
      console.log(resp, "resp");
      this.items.at(index).patchValue({
        storekeeperAttachmentId: resp.id
      });
      this.toastr.success("Item Attachment attach successfully!")
    }, err => {
      console.log(err, "error");
    })
  }

  itemattachement_filesaved(file: File, index: any) {
    const formData = new FormData();
    formData.append('itemno', index)
    if (file instanceof File) {
      formData.append('itemAttachments', file, file.name)
    }
    this.authservice.post_attachmentitem(formData).subscribe((resp: any) => {
      console.log(resp, "resp");
      this.items.at(index).patchValue({
        itemAttachments: resp.id
      });
      this.toastr.success("Item Attachment attach successfully!")
    }, err => {
      console.log(err, "error");
    })
  }


  selectedFile: File | null = null;

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      console.log("Selected file:", this.selectedFile);

      this.userDetailsForm.patchValue({
        attachment: this.selectedFile
      });
    }
  }

  LogRefNo: any;
  generateLogRefNo(): string {
    const timestamp = Date.now().toString();
    const randomPart = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.LogRefNo = `LOG-${timestamp}-${randomPart}`;
    return `LOG-${timestamp}-${randomPart}`;
  }

  ItemRefTag: any;
  generateItemRefTag(): string {
    this.ItemRefTag = `ITEM-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    return `ITEM-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  onSubmit(status : any = null) {
    this.userDetailsForm.markAllAsTouched();
    if (this.userDetailsForm.invalid) {
      this.toastr.error("Please enter valid fields!");
      return;
    }
    console.log(this.userDetailsForm.value, "userDetailsForm");

    const formData = new FormData();
    const formValue = this.userDetailsForm.value;
    formData.append('date', formValue.date);
    formData.append('name', formValue.name);
    formData.append('nationality', formValue.nationality);
    formData.append('id', formValue.id);
    formData.append('storeId', formValue.storeId);
    formData.append('phoneNumber', formValue.phoneNumber);
    formData.append('portId', formValue.portId);
    if (formValue.attachment) {
      const file = formValue.attachment;
      if (file instanceof File) {
        formData.append('attachment', file, file.name);
      } else {
        formData.append('attachment', file);
      }
    }

    const itemsData = this.items.controls.map((itemGroup: any) => {
      const item = itemGroup.value;
      return {
        itemDescription: item.itemDescription,
        id: item.id,
        quantity: item.quantity,
        reasonId: item.reason,
        itemTypeId: item.itemType,
        inspectorAttachmentId: item.itemAttachments,
        vendorId: item.vendorId,
        storekeeperAttachmentId: item.storekeeperAttachmentId,
        storeVerify: item.handoverYesNo == "true" ? true : false || item.handoverYesNo == true ? true : false,
        allCheck: item.allCheck,
        warehouseTypeId: item.warehouseTypeId,
        rowTypeId: item.rowTypeId,
        shelfTypeId: item.shelfTypeId,
        sectionTypeId: item.sectionTypeId
      };
    });


    formData.append('items', JSON.stringify(itemsData));

    if (this.userDetails.role.role === "Head Section") {
      this.HeadSection_datasubmitted(formData);
    } else {
      this.Inspector_datasubmitted(formData, status);
    }
  }

  Inspector_datasubmitted(formData: FormData, status : any = null) {
    if (this.logId) {
      this.authservice.update_inspectorlog(this.logId, formData).subscribe(
        (res) => {
          this.toastr.success("Log updated Successfully!")
          if(status){
           this.approved_declined(status)
          }else{
          this.router.navigate([`qatarcustoms-management/new-logs`]);
          }
        },
        (err) => {
          console.error('Error:', err);
          this.toastr.error(err.error.message)
        });

    } else {
      this.authservice.post_inspectorlog(formData).subscribe(
        (res) => {
          this.toastr.success("Log created Successfully!")
          this.router.navigate([`qatarcustoms-management/new-logs`]);
        },
        (err) => {
          console.error('Error:', err);
          this.toastr.error(err.error.message)
        }
      );
    }
  }

  HeadSection_datasubmitted(formData: FormData) {
    if (this.logId) {
      this.authservice.update_headSection(this.logId, formData).subscribe(
        (res) => {
          this.toastr.success("Log updated Successfully!")
          this.router.navigate([`qatarcustoms-management/new-logs`]);
        },
        (err) => {
          console.error('Error:', err);
          this.toastr.error(err.error.message)
        });
    }
  }


  get f() {
    return this.userDetailsForm.controls;
  }

  cancelbutton() {
    this.router.navigate([`qatarcustoms-management/new-logs`]);
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      console.log("Selected File:", file);
    }
  }

  singleuserdetails(event: any) {
    const selectedId = event.target.value;
    const selectedUser = this.Userdetails.find((u: any) => u.id == selectedId);
    console.log("Selected User:", selectedUser);

    this.userDetailsForm.patchValue({
      name: selectedUser.name,
      nationality: selectedUser.nationality,
      id: selectedUser.id,
      phoneNumber: selectedUser.phoneNumber,
    })

  }

  get_allport() {
    this.authservice.get_portname().subscribe((resp: any) => {
      this.get_allportdata = resp?.data;
    }, err => {
      console.log(err, "error");

    })
  }

  getlogById(id: any) {
    this.authservice.get_singlelog(id).subscribe((resp: any) => {
      this.getsinglelog = resp?.data;
      this.logpatchvalue(this.getsinglelog);
    }, err => {
      console.log(err, "error");
    })
  }

  previewUrl: string | ArrayBuffer | null = null;
  attachmentFilename : any
  isImage: boolean = false;
  destroydata_getbyId: any;
  yesornolabel_getbyId: any;

  logpatchvalue(apiData: any) {
    this.ApprovedandDeclined(apiData)
    this.condsubmitted_button(apiData);
    const existingFileUrl = apiData?.attachment;
    if (existingFileUrl) {
      this.previewUrl = existingFileUrl;
      this.attachmentFilename = apiData?.attachmentName
      this.isImage = this.checkIfImage(existingFileUrl);
    }
    this.userDetailsForm.patchValue({
      id: apiData.userId,
      name: apiData.name,
      nationality: apiData.nationality,
      phoneNumber: apiData.phoneNumber,
      attachment: apiData.attachment,
      date: apiData.date,
      portId: apiData.port?.id || null,
      storeId: apiData.store?.id || null
    });

    apiData.items.map((item: any, index : number) => {
      console.log(index, item, "apiData");

     if (item?.warehouseId) {
        this.get_warehouse_rowdata(item?.warehouseId);
      }
      if (item?.rowId) {
        this.get_warehouse_shelfata(item?.rowId);
      }
      if (item?.shelfId) {
        this.get_warehouse_sectionata(item?.shelfId);
      }
    });

    this.items.clear();
    if (apiData.items && apiData.items.length) {
      apiData.items.forEach((item: any, index: number) => {
        const reasonObj = this.get_reason.find((r: any) => r.id === item.reasonId);
        if (reasonObj) {
          this.destroydata_getbyId = reasonObj.reasonName || null;
          if (reasonObj?.reasonName === "Destroy") {
            this.yesornolabel_getbyId = "Handover Material to Assigned Vendor"
          } else if (reasonObj?.reasonName === "Restricted Items") {
            this.yesornolabel_getbyId = "Handover Material to MOI MOPH CID"
          } else if (reasonObj?.reasonName === "Issue to Customer") {
            this.yesornolabel_getbyId = "Handover Material to Customer"
          }
        }
        // if (item?.warehouseId) {
        //   this.get_warehouse_rowdata(item?.warehouseId);
        // }
        // if (item?.rowId) {
        //   this.get_warehouse_shelfata(item?.rowId);
        // }

        // if (item?.shelfId) {
        //   this.get_warehouse_sectionata(item?.shelfId);
        // }


        this.addItem({ ...item, destroydata: this.destroydata_getbyId, yesornolabel: this.yesornolabel_getbyId });
      });

    }
    console.log(this.userDetailsForm.value,)
     
  }

  checkIfImage(url: string): boolean {
    return url.match(/\.(jpeg|jpg|png|gif|webp)$/i) != null;
  }

  condsubmitted_button(apiData: any) {
    let Storestatus = apiData.Storestatus
    let HeadSectionstatus = apiData.HeadSectionstatus
    if (this.userDetails.role.role == "Inspector" && this.logId && (Storestatus == "Pending" || Storestatus == "Approved")) {
      this.SaveButton_hide = true
    } else if (this.userDetails.role.role == "Storekeeper" && this.logId && ((Storestatus == "Approved" && HeadSectionstatus != "Declined") || (Storestatus == "Declined" && HeadSectionstatus != "Declined"))) {
      this.SaveButton_hide = true
    } else if (this.userDetails.role.role == "Head Section" && this.logId && (HeadSectionstatus == "Pending" || HeadSectionstatus == "Approved" || HeadSectionstatus == "Declined")) {
      this.SaveButton_hide = true
    } else {
      this.SaveButton_hide = false
    }
  }

  ApprovedandDeclined(apiData: any) {
    let Storestatus = apiData.Storestatus
    let HeadSectionstatus = apiData.HeadSectionstatus
    if (this.userDetails.role.role == "Storekeeper" && this.logId && (Storestatus == "Pending" || HeadSectionstatus == "Declined")) {
      this.Approved_DeclinedButton_show = true
    } else if (this.userDetails.role.role == "Head Section" && this.logId && (HeadSectionstatus == "Pending")) {
      this.Approved_DeclinedButton_show = true
    } else {
      this.Approved_DeclinedButton_show = false
    }
  }
  
  approved_declined(status: any) {
    let id = this.logId;
    let data = {
      'status': status
    }
    this.authservice.post_approvedDeclined(id, data).subscribe(
      (res) => {
        if (status === "Approved") {
          this.toastr.success("Approved Successfully!")
          this.router.navigate([`qatarcustoms-management/new-logs`]);
        } else {
          this.toastr.success("Declined Successfully!")
          this.router.navigate([`qatarcustoms-management/new-logs`]);
        }
      },
      (err) => {
        console.error('Error:', err);
        this.toastr.error(err.error.message)
      }
    );
  }

  approvedsubmit(status : any){
    if(this.userDetails.role.role == 'Head Section'){
     this.approved_declined(status)
    }else{
   this.onSubmit(status)
    }
  }

  vissibleYesorNo(event: any, index: number) {
    const selectedId = event.target.value;
    const selectedObj = this.get_reason.find((x: any) => x.id == selectedId);
    const itemGroup = this.items.at(index);

    if (itemGroup) {
      itemGroup.patchValue({
        destroydata: selectedObj?.reasonName || '',
        yesornolabel: ''
      });

      if (selectedObj?.reasonName === "Destroy") {
        itemGroup.patchValue({ yesornolabel: "Handover Material to Assigned Vendor" });
      } else if (selectedObj?.reasonName === "Restricted Items") {
        itemGroup.patchValue({ yesornolabel: "Handover Material to MOI MOPH CID" });
      } else if (selectedObj?.reasonName === "Issue to Customer") {
        itemGroup.patchValue({ yesornolabel: "Handover Material to Customer" });
      }
    }
  }

  yesornovaluechecked(event: any, index: number) {
    const checkedvalue = (event.target.value === 'true');
    const itemGroup = this.items.at(index);
    if (itemGroup) {
      itemGroup.patchValue({ checkedvalue_YesNo: checkedvalue });
    }
  }

  selectedwarehouse(event: any, index : any = 0) {
    // this.get_warehouserow = []
    const itemsArray = this.userDetailsForm.get('items') as FormArray;
    itemsArray.at(index).get('rowTypeId')?.setValue('');
    itemsArray.at(index).get('shelfTypeId')?.setValue('');
    itemsArray.at(index).get('sectionTypeId')?.setValue('');
    // this.get_warehouserow[index]?.warehouseList[index]?.removeAt()
  //    if (this.get_warehouserow[index]?.warehouseList) {
  //   this.get_warehouserow[index].warehouseList = [];  // Reset the list
  // }

    const warehouseId = event.target.value;
    this.get_warehouse_rowdata2(warehouseId)
  }

  selectedwarehouse_row(event: any, index : any = 0) {
    //  this.get_warehouseshelfdata = []
    const itemsArray = this.userDetailsForm.get('items') as FormArray;
    itemsArray.at(index).get('shelfTypeId')?.setValue('');
    itemsArray.at(index).get('sectionTypeId')?.setValue('');

  //      if (this.get_warehouseshelfdata[index]?.wareShelfList) {
  //   this.get_warehouseshelfdata[index].wareShelfList = [];  // Reset the list
  // }
    const warehouseId = event.target.value;
    this.get_warehouse_shelfata2(warehouseId)
  }

  selectedwarehouse_shelf(event: any, index : any = 0) {
    // this.get_warehouse_section = []
    const itemsArray = this.userDetailsForm.get('items') as FormArray;
    itemsArray.at(index).get('sectionTypeId')?.setValue('');

  //       if (this.get_warehouse_section[index]?.wareSectionList) {
  //   this.get_warehouseshelfdata[index].wareSectionList = [];  // Reset the list
  // }

    const warehouseId = event.target.value;
    this.get_warehouse_sectionata2(warehouseId)
  }


  get_warehouse() {
    this.authservice.get_warehouseApi().subscribe((resp: any) => {
      this.get_warehousedata = resp?.data;
    }, err => {
      console.log(err, "error");

    })
  }

  get_warehouse_rowdata(Id: any) {
    this.authservice.get_warehouse_rowApi(Id).subscribe((resp: any) => {
      this.get_warehouserow.push({ warehouseList: !resp?.data ? [] : resp?.data })
    }, err => {
      console.log(err, "error");

    })
  }

  // get_warehouse_rowdata(Id: any, index: number) {
  //   this.authservice.get_warehouse_rowApi(Id).subscribe((resp: any) => {
  //     this.get_warehouserow = resp?.data;

  //     const currentRowId = this.items.at(index).get('rowTypeId')?.value;

  //     const matchedRow = this.get_warehouserow.find((row: any) => row.id === currentRowId);

  //     this.items.at(index).patchValue({
  //       rowTypeId: matchedRow ? matchedRow.id : this.get_warehouserow[index]?.id || null
  //     });
  //   }, err => {
  //     console.log(err, "error");
  //   });
  // }

  get_warehouse_shelfata(Id: any) {
    this.authservice.get_warehouse_shelfApi(Id).subscribe((resp: any) => {
      // this.get_warehouseshelfdata = resp?.data;
      this.get_warehouseshelfdata.push({ wareShelfList: !resp?.data ? [] : resp?.data, c: this.get_warehouseshelfdata.length + 1 })
      console.log(this.get_warehouseshelfdata, "this.get_warehouseshelfdata")
    }, err => {
      console.log(err, "error");

    })
  }

  get_warehouse_sectionata(Id: any) {
    this.authservice.get_warehouse_sectionApi(Id).subscribe((resp: any) => {
      // this.get_warehouse_section = resp?.data;
      this.get_warehouse_section.push({ wareSectionList: !resp?.data ? [] : resp?.data })
    }, err => {
      console.log(err, "error");

    })
  }




   get_warehouse_rowdata2(Id: any) {
    this.authservice.get_warehouse_rowApi(Id).subscribe((resp: any) => {
      this.get_warehouserow.push({ warehouseList: !resp?.data ? [] : resp?.data })
      
    }, err => {
      console.log(err, "error");

    })
  }

    get_warehouse_shelfata2(Id: any) {
    this.authservice.get_warehouse_shelfApi(Id).subscribe((resp: any) => {
      // this.get_warehouseshelfdata = resp?.data;
      this.get_warehouseshelfdata.push({ wareShelfList: !resp?.data ? [] : resp?.data, c: this.get_warehouseshelfdata.length + 1 })
      console.log(this.get_warehouseshelfdata, "this.get_warehouseshelfdata")
    }, err => {
      console.log(err, "error");

    })
  }

  get_warehouse_sectionata2(Id: any) {
    this.authservice.get_warehouse_sectionApi(Id).subscribe((resp: any) => {
      // this.get_warehouse_section = resp?.data;
      this.get_warehouse_section.push({ wareSectionList: !resp?.data ? [] : resp?.data })
    }, err => {
      console.log(err, "error");

    })
  }

}
