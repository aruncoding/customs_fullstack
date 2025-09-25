import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { GridApi, GridReadyEvent } from 'ag-grid-community';
import * as XLSX from 'xlsx';
import { AuthService } from 'src/app/shared/services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { WarehouseItemlistComponent } from './warehouse-itemlist/warehouse-itemlist.component';

@Component({
  selector: 'app-warehouse-management',
  templateUrl: './warehouse-management.component.html',
  styleUrls: ['./warehouse-management.component.scss']
})

export class WarehouseManagementComponent {
private gridApi!: GridApi<any>;
  private gridColumnApi: any;
  rowData: any = [
  ];
  candidate_id?: number;
  assignAction: any;
  rowClass: any;
  matBtnColor: boolean = true;
  selectedQoutList: any = [];
  userLoginId: any;
  loginUser: any;
  public gridOptions: any = { rowSelection: 'multiple', rowHeight: 55, popupParent: document.body, context: { componentParent: this } };
  manageLeadFilter: any;
  showLoader: boolean = false;
  ModuleSubModuleList: any;
  showLoader_dwnld: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authservice : AuthService,
    private dialog: MatDialog
  ) {
    this.rowClass = 'rowClass';
  }

  ngOnInit(): void {
    let lg: any = localStorage.getItem('User Details');
    this.loginUser = JSON.parse(lg);
    console.log(this.loginUser,"loginUser");
    this.getwarehouselog();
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
      flex: 0.3,
    },
      {
      headerName: 'Warehouse Name',
      field: 'warehousename',
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      headerTooltip : 'Warehouse Name',
      tooltipField: 'warehousename', 
      cellClass: 'grid-cell-centered',
      flex: 1.2,
    },
    {
      headerName: 'Address',
      field: 'address',
      headerTooltip : 'Address',
      tooltipField: 'address', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 1.5,
    },
    {
      headerName: 'Total Capacity',
      field: 'totalCapacity',
      headerTooltip : 'Total Capacity',
      tooltipField: 'totalCapacity', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 0.9,
    },
        {
      headerName: 'Remaining Capacity',
      field: 'remainingCapacity',
      headerTooltip : 'Remaining Capacity',
      tooltipField: 'remainingCapacity', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 0.9,
    },
    {
      headerName: 'Number of Items',
      field: 'totalItems',
      headerTooltip : 'Number of Items',
      tooltipField: 'totalItems', 
      sortable: true,
      resizable: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellClass: 'grid-cell-centered',
      flex: 0.9,
    },
    {
  headerName: 'Items View',
  field: 'id',   // row ka unique id bhej dena
  flex: 0.7,
  cellRenderer: (params: any) => {
    const button = document.createElement('button');
    button.innerText = 'View';
    button.classList.add('btn', 'btn-primary', 'view-btn'); // custom CSS
    button.addEventListener('click', () => {
      params.context.componentParent.openItemPopup(params.data); 
    });
    return button;
  },
  cellClass: 'grid-cell-centered',
}
  ];

  openItemPopup(rowData: any) {
    this.dialog.open(WarehouseItemlistComponent, {
      width: '80%',
      height:'80%',
      data: rowData   // row ki puri data bhej di
    });
  }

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

  getwarehouselog(){
  this.authservice.get_warehouselog().subscribe((resp : any)=>{
   this.rowData = resp?.data
  }, err=>{
    console.log(err,"commonservice");
  })
  }

  adduser(){
    this.router.navigate([`qatarcustoms-management/add-logs`]);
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

