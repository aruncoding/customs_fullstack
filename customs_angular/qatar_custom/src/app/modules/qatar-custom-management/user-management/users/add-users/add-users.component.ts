import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-users',
  templateUrl: './add-users.component.html',
  styleUrls: ['./add-users.component.scss']
})
export class AddUsersComponent {
  userDetailsForm: FormGroup;
  submitted = false;
  fileError: string | null = null;
  selectedFile: File | null = null;
  getrolesdata : any = [];
  get_allportdata : any = [];
  get_warehousedata: any = [];
  userid : any ;
  get_singleuserdata : any ;
   
  roles : any = [
  { id: 1, name: 'Area Manager' },
  { id: 2, name: 'Supervisor' },
  { id: 3, name: 'Admin' },
  { id: 4, name: 'Staff' }
];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authservice : AuthService,
    private tosatr : ToastrService,
    private activatedroute : ActivatedRoute
  ) {
    this.userDetailsForm = this.fb.group({
      title: ['', Validators.required],
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      gender: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      personalEmail: ['', [Validators.required, Validators.email]],
      officialEmail: ['', [Validators.required, Validators.email]],
      password: ['',[Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)]],
      roleId: [null, Validators.required],
      warehouseId:[null, Validators.required],
      portId:['', Validators.required]
      // profilePic: [null] 
    });
  }

   ngOnInit(): void {
    this.getroles();
    this.get_allport();
    this.get_warehouse()
    this.activatedroute.params.subscribe((params : any)=>{
      console.log(params,"activatedroute");
      this.userid = params.id;
      if(this.userid){
     this.getsingleuser(this.userid);
      }
    })
  }

  get f() {
    return this.userDetailsForm.controls;
  }

  getroles(){
    this.authservice.get_roles().subscribe((resp : any)=>{
    this.getrolesdata = resp?.data;
    },err =>{
      console.log(err,"error");
      
    })
  }

  get_allport(){
    this.authservice.get_portname().subscribe((resp : any)=>{
    this.get_allportdata = resp?.data;
    },err =>{
      console.log(err,"error");
      
    })
  }

   get_warehouse(){
    this.authservice.get_warehouseApi().subscribe((resp : any)=>{
    this.get_warehousedata = resp?.data;
    },err =>{
      console.log(err,"error");
      
    })
  }

 getsingleuser(id : any){
    this.authservice.get_singleuser(id).subscribe((resp : any)=>{
    this.get_singleuserdata = resp?.data;
    this.UserdetailsPatch(this.get_singleuserdata);
    },err =>{
      console.log(err,"error");
    })
  }

  UserdetailsPatch(data : any){
   this.userDetailsForm.patchValue({
     title: data?.title,
      firstName: data?.firstName,
      middleName: data?.middleName,
      lastName: data?.lastName,
      gender: data?.gender,
      dateOfBirth: data?.dateOfBirth,
      contactNumber: data?.contactNumber,
      personalEmail: data?.personalEmail,
      officialEmail: data?.officialEmail,
      warehouseId : data?.warehouseId,
      password: data?.password,
      roleId: data?.role?.id,
      portId : data?.port?.id
   })
  }

  onFileSelect(event: any) {
    const file = event.target.files?.[0] ?? null;
    this.fileError = null;
    this.selectedFile = null;
    this.userDetailsForm.patchValue({ profilePic: null });
    this.userDetailsForm.get('profilePic')?.setErrors(null);

    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.fileError = 'Only image files are allowed';
      this.userDetailsForm.get('profilePic')?.setErrors({ invalidFile: true });
      return;
    }
    if (file.size > 2 * 1024 * 1024) { // 2MB
      this.fileError = 'File size must be less than 2MB';
      this.userDetailsForm.get('profilePic')?.setErrors({ maxSize: true });
      return;
    }

    this.selectedFile = file;
    this.userDetailsForm.patchValue({ profilePic: file });
    this.userDetailsForm.get('profilePic')?.updateValueAndValidity();
    console.log('Selected File:', file);
  }

  onSubmit() {
    this.submitted = true;
    this.userDetailsForm.markAllAsTouched();

    if (this.userDetailsForm.invalid) {
      console.log('Form invalid', this.userDetailsForm.errors);
      this.tosatr.error("Please enter required fields!")
      return;
    }
   
    if(this.userid){
     this.userupdate(this.userid);
    }else{
     this.useradd()
    }
  }
  
  useradd(){
    // const formData = new FormData();
    // Object.keys(this.userDetailsForm.controls).forEach(key => {
    //   if (key === 'profilePic') {
    //     if (this.selectedFile) formData.append('profilePic', this.selectedFile);
    //   } else {
    //     const value = this.userDetailsForm.get(key)?.value;
    //     formData.append(key, value ?? '');
    //   }
    // });

    let data = this.userDetailsForm.value
    this.authservice.post_registration(data).subscribe((resp : any)=>{
      console.log(resp);
      this.tosatr.success("Signup Successfully!")
      this.router.navigate([`qatarcustoms-management/users`]);
    }, err =>{
      console.log(err);
    })
  }

  userupdate(id : any){

    // const formData = new FormData();
    // Object.keys(this.userDetailsForm.controls).forEach(key => {
    //   if (key === 'profilePic') {
    //     if (this.selectedFile) formData.append('profilePic', this.selectedFile);
    //   } else {
    //     const value = this.userDetailsForm.get(key)?.value;
    //     formData.append(key, value ?? '');
    //   }
    // });

    let data = this.userDetailsForm.value
    this.authservice.update_registration(data , id).subscribe((resp : any)=>{
      console.log(resp);
      this.tosatr.success("Update Successfully!")
      this.router.navigate([`qatarcustoms-management/users`]);
    }, err =>{
      console.log(err);
    })
  }
  cancelbutton() {
    this.router.navigate([`qatarcustoms-management/users`]);
  }
}


