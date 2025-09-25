import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ICellRendererParams } from 'ag-grid-community';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-action',
  templateUrl: './user-action.component.html',
  styleUrls: ['./user-action.component.scss']
})
export class UserActionComponent implements OnInit {
  assignAction: any;
  singleData: any = {};
  moduleData:any;
  private params!:any
  @Output() userId = new EventEmitter<any>();

  constructor(private route: Router,
    private router: Router,
    private toster: ToastrService,
  ) {
  }
  ngOnInit(): void {
  }

  public cellValue: any;
  reloadCurrentRoute() {
    let currentUrl = this.route.url;
    this.route.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.route.navigate([currentUrl]);
    });
  }
  agInit(params: ICellRendererParams): void {
    this.cellValue = this.getValueToDisplay(params);
    this.singleData = params?.data;
    this.moduleData = (params as any).moduleData;
     this.params = params
  }
  getValueToDisplay(params: ICellRendererParams) {
    return params.valueFormatted ? params.valueFormatted : params.data.employee_id;
  }

  refresh(params: ICellRendererParams): boolean {
    this.cellValue = this.getValueToDisplay(params);
    return true;
  }

  edit() {
    console.log(this.singleData, 'singleData');
    const id = this.singleData?.id;
    if(id){
    this.router.navigate([`/qatarcustoms-management/add-users/${id}`]);
    }
  }
  lead_summery:any='lead_summery'

  openQuo(e: any) {
    e.stopPropagation();
    const id = this.singleData?.id;
    // if (id) {
    //   this.router.navigate([`master/crm/account-details/${id}`]);
    // }
    // this.router.navigate(['superadmin/client-details'])
  }
  
  cloneLead(e:any){
    console.log('cloneLead');
  };

  reassignLead(e:any){
    console.log('reassignLead');
    let data = {title:"Reassign",quotation_id:this.singleData.quotation_id};
    // this.openMoveLeadActPoup(data);
  };
  downloadQ(e:any) {
    e.stopPropagation();
    const id = this.singleData?.sales_order_id;
  }

  delete(event : any){
  this.params.onDelete(this.singleData.id)
  }

}






