import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { GridApi, GridReadyEvent } from 'ag-grid-community';
// import { ToastrService } from 'ngx-toastr';
import * as XLSX from 'xlsx';
// import { UserActionComponent } from './user-action/user-action.component';
import { AgGridModule } from 'ag-grid-angular';
import { CommonModule } from '@angular/common';
import { AuthService } from 'src/app/shared/services/auth.service';
import { NewActionLogComponent } from './new-action-log/new-action-log.component';
// import { CommonserviceService } from 'src/app/@shared/services/commonservice.service';

@Component({
  selector: 'app-new-logs',
  templateUrl: './new-logs.component.html',
  styleUrls: ['./new-logs.component.scss']
})
export class NewLogsComponent {
private gridApi!: GridApi<any>;
  private gridColumnApi: any;
  rowData: any = [
    // { name: 'Shainkey Mudgal', email: 'shainkey@example.com', role: 'Admin', status: 'Active' },
    // { name: 'Pooja Sharma', email: 'pooja@crm.com', role: 'Manager', status: 'Inactive' }
  ];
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
  columnDefs :any= []

  constructor(
    private fb: FormBuilder,
    // private toast: ToastrService,
    private router: Router,
    private authservice : AuthService
  ) {
    this.rowClass = 'rowClass';
  }

  ngOnInit(): void {
    let lg: any = localStorage.getItem('User Details');
    this.loginUser = JSON.parse(lg);
    console.log(this.loginUser,"loginUser");
    this.columnDefs = [...this.with_actioncolumnDefs];

    this.userdetails("Pending");
  }
  onPageSizeChanged() {
    var value = (document.getElementById('page-size') as HTMLInputElement)
      .value;
    this.gridApi.paginationSetPageSize(Number(value));
  }

 public with_actioncolumnDefs = [
    {
      headerName: 'S No.',
      valueGetter: 'node.rowIndex + 1',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 0.5,
      // minWidth: 100,
    },
      {
      headerName: 'User Id',
      field: 'log_userId',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      headerTooltip : 'User Id',
      tooltipField: 'log_userId', 
      cellClass: 'grid-cell-centered',
      flex: 1,
      // minWidth: 150,
    },
    {
      headerName: 'User Name',
      field: 'log_name',
      headerTooltip : 'User Name',
      tooltipField: 'log_name', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      // minWidth: 150,
    },
    {
      headerName: 'Port Name',
      field: 'portName',
      headerTooltip : 'Port Name',
      tooltipField: 'portName', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1.3,
      // minWidth: 200,
    },
        {
      headerName: 'Store Name',
      field: 'storeName',
      headerTooltip : 'Store Name',
      tooltipField: 'storeName', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      // minWidth: 200,
    },
    {
      headerName: 'Number of Items',
      field: 'itemsCount',
      headerTooltip : 'Number of Items',
      tooltipField: 'itemsCount', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      // minWidth: 200,
    },
     {
      headerName: 'Head Section Status',
      field: 'log_HeadSectionstatus',
      headerTooltip : 'Head Section Status',
      tooltipField: 'log_HeadSectionstatus', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      // minWidth: 200,
    },
     {
      headerName: 'Date',
      field: 'log_createdAt',
      headerTooltip: 'Date',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      // minWidth: 200,
      valueFormatter: (params: any) => {
        if (!params.value) return '';
        const date = new Date(params.value);
        return date.toLocaleDateString('en-GB');
      },
       tooltipValueGetter: (params: any) => {
    if (!params.value) return '';
    const date = new Date(params.value);
    return date.toLocaleString('en-GB', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    }); 
  },
    },
    {
      headerName: 'Action',
      field: 'log_id',
      flex: 0.7,
      // minWidth: 150,
      cellRenderer: NewActionLogComponent,
      cellRendererParams: {
        className: 'mat-blue',
        hideRequestButton: true,
        hideDetailsButton: false,
        hideDownloadIcon: false,
        showCustomIcon: false, // Hide attachment icon
      },
      cellClass: 'grid-cell-centered',
    },
  ];

   public Without_actioncolumnDefs = [
    {
      headerName: 'S No.',
      valueGetter: 'node.rowIndex + 1',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 100,
    },
      {
      headerName: 'User Id',
      field: 'log_userId',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
       headerTooltip : 'User Id',
      tooltipField: 'log_userId', 
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 150,
    },
    {
      headerName: 'User Name',
      field: 'log_name',
      headerTooltip : 'User Name',
      tooltipField: 'log_name', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 150,
    },
    {
      headerName: 'Port Name',
      field: 'portName',
      headerTooltip : 'Port Name',
      tooltipField: 'portName',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 200,
    },
        {
      headerName: 'Store Name',
      field: 'storeName',
      headerTooltip : 'Store Name',
      tooltipField: 'storeName', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 200,
    },
    {
      headerName: 'Number of Items',
      field: 'itemsCount',
      headerTooltip : 'Number of Items',
      tooltipField: 'itemsCount', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 200,
    },
    {
      headerName: 'Head Section Status',
      field: 'log_HeadSectionstatus',
      headerTooltip : 'Head Section Status',
      tooltipField: 'log_HeadSectionstatus',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1,
      minWidth: 200,
    },
     {
      headerName: 'Date',
      field: 'log_createdAt',
      headerTooltip: 'Date',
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
      },
       tooltipValueGetter: (params: any) => {
    if (!params.value) return '';
    const date = new Date(params.value);
    return date.toLocaleString('en-GB', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    }); 
  },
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
    // console.log('Clicked row data:', RowData);
    this.router.navigate([`master/crm/lead-details/${RowData.quotation_id}`]);
  }

  goBack() {
    window.history.back();
  }

  onSelectionChanged(event: any): void {
    // Access the selected rows
    this.selectedQoutList = [];
    let selectedRows = this.gridApi.getSelectedRows();
    if (selectedRows?.length) {
      selectedRows?.map((item: any) => {
        this.selectedQoutList.push({ create_quotation_id: item?.quotation_id })
      })
    }
    // this.selectedQuots = selectedRows;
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

  userdetails(status : any){
  this.authservice.get_inspectorlog(status).subscribe((resp : any)=>{
   this.rowData = resp
  }, err=>{
    console.log(err,"commonservice");
  })
  }

  adduser(){
    this.router.navigate([`qatarcustoms-management/add-logs`]);
  }

  
  selectedTab: string = 'Pending';
  selectTab(tabName: string) {
    this.selectedTab = tabName;
    if(this.loginUser?.role?.role =='Storekeeper' && this.selectedTab === 'HeadSection'){
    this.columnDefs = [...this.Without_actioncolumnDefs];
    }else{
    this.columnDefs = [...this.with_actioncolumnDefs];
    }
    this.userdetails(this.selectedTab);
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






