// auth.interceptor.ts
//intercepts every outgoing request, clones it, and injects the token into the Authorization header

import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (request, next) => 
{
    const adminSessionToken = localStorage.getItem('auth_token');

    //check if a token exists, clone the request and add the bearer header
    if (adminSessionToken) 
    {
        const clonedReq = request.clone(
        {
            setHeaders: 
            {
                Authorization: `Bearer ${adminSessionToken}`
            }
        });
        return next(clonedReq);
    }
    return next(request);
};