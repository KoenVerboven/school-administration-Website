import { SidebarCategoryItem } from "./models/SidebarCategoryItem.model";

export const  sidebarCategoryItems: SidebarCategoryItem[] = [
    {
      id:1,
      title :'Schools',
      visible:true,
      children: [
        {
          id:1,
          title :'Schools',
          itemCount:0,
          routerLink:'schools',
          icon:'bi bi-buildings',
          visible:true
       },
       {
          id:2,
          title :'Departments',
          itemCount:0,
          routerLink:'departments',
          icon:'bi bi-buildings',
          visible:true
       },
       {
          id:3,
          title :'Classes',
          itemCount:0,
          routerLink:'classes',
          icon:'bi bi-book',
          visible:true
       },
       {
          id:4,
          title :'Dashboard',
          itemCount:0,
          routerLink:'dashbord',
          icon:'bi bi-grid-3x3-gap-fill',
          visible:true
       },
    ]
    },
    {
      id:2,
      title :'Students',
      visible:true,
      children: [
        {
          id:1,
          title :'Students',
          itemCount:0,
          routerLink:'students',
          icon:'bi bi-mortarboard',
          visible:true
       },
       {
          id:2,
          title :'Student Presence',
          itemCount:0,
          routerLink:'studentpresence',
          icon:'bi bi-mortarboard',
          visible:true
       },
       {
          id:2,
          title :'Student Plans',
          itemCount:0,
          routerLink:'studyplans',
          icon:'bi bi-calendar2-check',
          visible:true
       },
      ]
    },
    {
      id:3,
      title :'Teachers',
      visible:true,
      children: [
        {
          id:1,
          title :'Teachers',
          itemCount:0,
          routerLink:'teachers',
          icon:'bi bi-person-workspace',
          visible:true
       },
       {
          id:2,
          title :'Teacher Presence',
          itemCount:0,
          routerLink:'teacherpresence',
          icon:'bi bi-person-workspace',
          visible:true
       },
      ]
    },
    {
      id:4,
      title :'Courses',
      visible:true,
      children: [
        {
          id:1,
          title :'Courses',
          itemCount:0,
          routerLink:'courses',
          icon:'bi bi-book',
          visible:true
       },
       {
          id:2,
          title :'Courses Schedule',
          itemCount:0,
          routerLink:'courseSheduleWeekOverview',
          icon:'bi bi-calendar-week',
          visible:true
       },
      ]
    },
    {
      id:4,
      title :'Exams',
      visible:true,
      children: [
        {
          id:1,
          title :'Exams',
          itemCount:0,
          routerLink:'exams',
          icon:'bi bi-question-circle',
          visible:true
       },
       {
          id:2,
          title :'Exam Questions',
          itemCount:0,
          routerLink:'examquestions',
          icon:'bi bi-question-circle',
          visible:true
       },
        {
          id:3,
          title :'Exam Results',
          itemCount:0,
          routerLink:'examresults',
          icon:'bi bi-question-circle',
          visible:true
       },
      ]
    },
    {
      id:4,
      title :'Invoices',
      visible:true,
      children: [
        {
          id:1,
          title :'Invoices',
          itemCount:0,
          routerLink:'invoices',
          icon:'bi bi-cash-coin',
          visible:true
       },
       {
          id:2,
          title :'Payments',
          itemCount:0,
          routerLink:'payments',
          icon:'bi bi-cash-coin',
          visible:true
       },
      ]
    },
  ]
    