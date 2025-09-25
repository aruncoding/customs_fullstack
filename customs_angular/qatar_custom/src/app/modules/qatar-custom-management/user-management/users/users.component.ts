import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { GridApi, GridReadyEvent } from 'ag-grid-community';
import { AuthService } from 'src/app/shared/services/auth.service';
import { UserActionComponent } from './user-action/user-action.component';
import { ToastrService } from 'ngx-toastr';
// import { ToastrService } from 'ngx-toastr';
import * as XLSX from 'xlsx';
// import { UserActionComponent } from './user-action/user-action.component';
import { AgGridModule } from 'ag-grid-angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  private gridApi!: GridApi<any>;
  private gridColumnApi: any;
  rowData: any = [];
  candidate_id?: number;
  assignAction: any;
  rowClass: any;
  matBtnColor: boolean = true;
  selectedQoutList: any = [];
  userLoginId: any;
  loginUser: any;
  public gridOptions: any = { rowSelection: 'multiple', rowHeight: 55, popupParent: document.body };
  manageLeadFilter: any;
  showLoader: boolean = false;
  ModuleSubModuleList: any;
  showLoader_dwnld: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private toastr : ToastrService
  ) {
    this.rowClass = 'rowClass';
  }

  ngOnInit(): void {
    this.userdetails();
  }
  onPageSizeChanged() {
    var value = (document.getElementById('page-size') as HTMLInputElement)
      .value;
    this.gridApi.paginationSetPageSize(Number(value));
  }

  public columnDefs = [
    {
      headerName: 'S No.',
      valueGetter: 'node.rowIndex + 1',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 0.5,
      minWidth: 100,
    },
    {
      headerName: 'Employee Name',
      field: 'firstName',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 150,
      valueGetter: (params: any) => {
        return `${params.data.firstName || ''} ${params.data.lastName || ''}`.trim();
      }
    },

    {
      headerName: 'Official Email ID',
      field: 'officialEmail',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 200,
    },
    {
      headerName: 'Mobile Number',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 200,
      valueGetter: (params: any) => `${params.data.contactNumber}`
    },
    {
      headerName: 'User Role',
      field: 'role',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 250,
    },
      {
      headerName: 'Port Name',
      field: 'portName',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 250,
    },
    {
      headerName: 'Created At',
      field: 'createdAt',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 0.5,
      minWidth: 200,
      valueFormatter: (params: any) => {
        if (!params.value) return '';
        const date = new Date(params.value);
        return date.toLocaleDateString('en-GB');
      }
    },
    {
      headerName: 'Action',
      field: 'id',
      flex: 1,
      minWidth: 150,
      cellRenderer: UserActionComponent,
      cellRendererParams: {
        onDelete: (id: number) => this.handleDelete(id), // 👈 pass callback
        className: 'mat-blue',
        hideRequestButton: true,
        hideDetailsButton: false,
        hideDownloadIcon: false,
        showCustomIcon: false,
      },
      cellClass: 'grid-cell-centered',
    },
  ];

  public getContextMenuItems(params: any) {
    return ['copy', 'paste'];
  };

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //
  }

  onFilterTextBoxChanged() {
    this.gridApi.setQuickFilter(
      (document.getElementById('filter-text-box') as HTMLInputElement).value
    );
  }

  onRowClicked(event: any) {
    const RowData = event.data;
    this.router.navigate([`master/crm/lead-details/${RowData.quotation_id}`]);
  }

  goBack() {
    window.history.back();
  }

  onSelectionChanged(event: any): void {
    this.selectedQoutList = [];
    let selectedRows = this.gridApi.getSelectedRows();
    if (selectedRows?.length) {
      selectedRows?.map((item: any) => {
        this.selectedQoutList.push({ create_quotation_id: item?.quotation_id })
      })
    }
    console.log('Selected Rows:', selectedRows, this.selectedQoutList);
  }

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  organizeLeadData(data: any) {
    const columnOrder = [
      "quotation_number",
      "quotation_summary",
      "associated_deal_name",
      "associated_company_name",
      "associated_contacts_name",
      "quotation_status",
      "grand_total",
      "owner_email",
      "owner_name",
      "created_by",
      "created_at",
    ];
    const orderedData = data.map((item: any) => {
      const reordered: any = {};
      columnOrder.forEach(key => {
        reordered[key] = item[key] ?? '';
      });
      return reordered;
    });
    return orderedData;
  };

  toExportFileName(excelFileName: string): string {
    return `${excelFileName}_export_${new Date().getTime()}.xlsx`;
  }

  exportAsExcelFile(json: any[], excelFileName: string): void {
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    XLSX.writeFile(workbook, this.toExportFileName(excelFileName));
  };

  userdetails() {
    this.authService.get_userdetails().subscribe((resp: any) => {
      console.log(resp);
      this.rowData = resp.data;
    }, err => {
      console.log(err, "error");

    })
  }

  adduser() {
    this.router.navigate([`qatarcustoms-management/add-users`]);
  }

  
  handleDelete(id: number){
  this.authService.get_singleuserdelete(id).subscribe((resp : any)=>{
   this.toastr.success("Delete Successfully!")
   this.userdetails();
  }, err =>{
    console.log(err,"err");
  })
  }

}

export interface Candidate {
  candidate_id: number;
  condidate_name: string;
  email: string;
  mobile: string;
  assigned_hiring_manager: string;
  status: string;
  updatedAt: string;
  upload_resume: string;
}





