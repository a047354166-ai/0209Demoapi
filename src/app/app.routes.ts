import { Routes } from '@angular/router';
import { ApiDemoComponent } from './@component/apidemo/apidemo.component';
import { Apidemo3Component } from './@component/apidemo3/apidemo3.component';



export const routes: Routes = [
  { path:'apidemo',component: ApiDemoComponent },
  { path:'apidemo3',component: Apidemo3Component },


];
