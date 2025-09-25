// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-header',
//   templateUrl: './header.component.html',
//   styleUrls: ['./header.component.scss']
// })
// export class HeaderComponent {

// }
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  userDetails : any;
  user: any = {
    firstName: 'Shainkey',
    lastName: 'Sharma',
    profileImage: '', 
  };

  defaultProfile: string = '/assets/qatar-bg.jpg';
  currentDate = new Date();
  selectedCompany = 'Elite Mindz Software';
  selectedYear = '2025-2026';
  selectedLanguage = 'EN';
  companies = ['Elite HR Practice', 'Elite Mindz Software', 'Elite Mindz Sales'];
  years = ['2023-2024', '2024-2025', '2025-2026'];
  stars = Array(5); 

  constructor(
    private router: Router,
    private toastr : ToastrService
  ) {}

  ngOnInit(): void {
     this.userDetails = JSON.parse(localStorage.getItem("User Details") || '{}');
     console.log(this.userDetails,"userDetails");
     
  }

 logout(): void {
   localStorage.clear();
  sessionStorage.clear();
  this.toastr.success("Logout Successfully")
  this.router.navigate(['/auth/login']);
  }
  

}


