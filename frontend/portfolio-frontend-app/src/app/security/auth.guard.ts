//auth.guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';


//guard will prevents unauthenticated users from manually typing protected admin urls
export const authRouteGuard: CanActivateFn = (route, state) => 
{
    const router = inject(Router);
    const adminSessionToken = localStorage.getItem('admin_auth_token'); //admin_auth_token  auth_token

    if (adminSessionToken) 
    {
        // Optional: Decode token here to verify if it is expired
        // console.log("adminSessionToken-true");
        return true; 
    }

    // Not logged in? Redirect them straight back to login page
    // router.navigate(['/login']);
    // console.log("adminSessionToken-false");

    return false;
};