import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

interface MenuItem {
  name: string;
  icon?: string;
  route?: string;
  children?: MenuItem[];
  role?: string[];
}
@Component({
  selector: 'app-left-sidemenu-bar',
  templateUrl: './left-sidemenu-bar.component.html',
  styleUrls: ['./left-sidemenu-bar.component.scss']
})
export class LeftSidemenuBarComponent implements OnInit {
  menuList: MenuItem[] = [
    //    {
    //   name: 'User Management',
    //   icon: 'fas fa-users',
    //   role: ['qatarcustoms-management'],
    //   route:'/qatarcustoms-management/users',
    //   // children: [
    //   //   {
    //   //     name: 'Users',
    //   //     route: '/qatarcustoms-management/users',
    //   //   },
    //   //   // {
    //   //   //   name: 'Roles',
    //   //   //   route: '/qatarcustoms-management/roles'
    //   //   // },
    //   //   // {
    //   //   //   name: 'Permissions',
    //   //   //   route: '/qatarcustoms-management/permissions'
    //   //   // }
    //   // ]
    // },
    // {
    //   name: 'New Logs',
    //   icon: 'fas fa-users',
    //   role: ['qatarcustoms-management'],
    //   route: '/qatarcustoms-management/new-logs'
    // }
  ];

  currentUserRole: string = '';
  filteredMenuList: MenuItem[] = [];

  openMenus: Set<string> = new Set();
  openSubMenus: Set<string> = new Set();

  constructor(
    private router: Router,
    private AuthService: AuthService
  ) { }

  ngOnInit(): void {
    // this.filterMenuByRole();
    this.currentUserRole = this.AuthService.getCurrentUserRole();
    this.loadMenus();
  }



  loadMenus() {
    this.AuthService.get_leftsideMenubar().subscribe((resp: any) => {
      this.menuList = resp.menuList;
      console.log(this.menuList, "menuList");
      this.filterMenuByRole();
      this.restoreState();
    }, err => {
      console.log(err, "error");
    })
  }

  filterMenuByRole(): void {
    this.filteredMenuList = this.menuList.filter(item => {
      return !item.role || item.role.includes(this.currentUserRole);
    });
  }

  toggleMenu(item: MenuItem): void {
    const key = item.name;
    this.openMenus.has(key) ? this.openMenus.delete(key) : this.openMenus.add(key);
    this.saveState();
  }

  toggleSubMenu(subItem: MenuItem, event: MouseEvent): void {
    event.stopPropagation();
    const key = subItem.name;
    this.openSubMenus.has(key)
      ? this.openSubMenus.delete(key)
      : this.openSubMenus.add(key);
    this.saveState();
  }

  isOpen(item: MenuItem): boolean {
    return this.openMenus.has(item.name);
  }

  isSubOpen(subItem: MenuItem): boolean {
    return this.openSubMenus.has(subItem.name);
  }

  saveState(): void {
    localStorage.setItem('openMenus', JSON.stringify(Array.from(this.openMenus)));
    localStorage.setItem('openSubMenus', JSON.stringify(Array.from(this.openSubMenus)));
  }

  restoreState(): void {
    const storedMenus = localStorage.getItem('openMenus');
    const storedSubMenus = localStorage.getItem('openSubMenus');
    this.openMenus = new Set(storedMenus ? JSON.parse(storedMenus) : []);
    this.openSubMenus = new Set(storedSubMenus ? JSON.parse(storedSubMenus) : []);
  }
}

