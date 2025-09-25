import { Component, Inject, OnInit } from '@angular/core';
import { GridApi, GridReadyEvent } from 'ag-grid-community';
import { AuthService } from 'src/app/shared/services/auth.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-warehouse-itemlist',
  templateUrl: './warehouse-itemlist.component.html',
  styleUrls: ['./warehouse-itemlist.component.scss']
})
export class WarehouseItemlistComponent implements OnInit {
  private gridApi!: GridApi<any>;
  private gridColumnApi: any;
  rowData: any = [];
  showLoader: boolean = false;

  public gridOptions: any = {
    rowSelection: 'multiple',
    rowHeight: 55,
    popupParent: document.body
  };

  constructor(
    private authservice: AuthService,
    public dialogRef: MatDialogRef<WarehouseItemlistComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    console.log("Popup data received:", this.data);
    this.loadItems(this.data?.id);
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
  }

// onFilterTextBoxChanged() {
//   if (this.gridApi) {
//     const filterValue = (document.getElementById('filter-text-box') as HTMLInputElement).value;
//     this.gridApi.setQuickFilter(filterValue);
//   }
// }

onFilterTextBoxChanged(event: any) {
  if (this.gridApi) {
    const filterValue = event.target.value;
    this.gridApi.setQuickFilter(filterValue);
  }
}


  loadItems(id : any) {
    this.showLoader = true;
    this.authservice.get_warehouse_lislog(id).subscribe(
      (resp: any) => {
        this.rowData = resp?.data;
        this.showLoader = false;
      },
      (err : any) => {
        console.error(err);
        this.showLoader = false;
      }
    );
  }

  closePopup() {
    this.dialogRef.close();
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
  },
    {
    headerName: 'Item Ref Tag',
    field: 'itemRefTag',
    headerTooltip: 'Item Ref Tag',
    tooltipField: 'itemRefTag',
    flex: 1.2,
  },
  {
    headerName: 'Item Description',
    field: 'itemDescription',
    headerTooltip: 'Item Description',
    tooltipField: 'itemDescription',
    flex: 1.2,
  },
  {
    headerName: 'Quantity',
    field: 'quantity',
    headerTooltip: 'Quantity',
    tooltipField: 'quantity',
    flex: 0.8,
  },
  {
    headerName: 'Capacity',
    field: 'capacity',
    headerTooltip: 'Capacity',
    tooltipField: 'capacity',
    flex: 0.8,
  },
  {
    headerName: 'Row',
    valueGetter: (params : any) => params.data?.row?.name || '',
    headerTooltip: 'Row',
    tooltipValueGetter: (params : any) => params.data?.row?.name || '',
    flex: 1,
  },
  {
    headerName: 'Shelf',
    valueGetter: (params : any) => params.data?.shelf?.name || '',
    headerTooltip: 'Shelf',
    tooltipValueGetter: (params : any) => params.data?.shelf?.name || '',
    flex: 1,
  },
  {
    headerName: 'Section',
    valueGetter: (params : any) => params.data?.section?.name || '',
    headerTooltip: 'Section',
    tooltipValueGetter: (params : any) => params.data?.section?.name || '',
    flex: 1,
  },
];


}

