
/*
This file contains all global env variable for the frount end app
*/

export const APP_VERSION = '1.0.0';

export const ENVIRONMENT = 
{
  production: false,
  apiBaseUrl: 'http://localhost:8082/api',
  tokenKey:'admin_auth_token',
  fileDataPath:'var/data/digitalPortfolio/uploads',

}


export const ADMIN_API_URLS = 
{
  adminLoginURl:ENVIRONMENT.apiBaseUrl+'/auth/login',

  //edit urls
  editPersonalInfoUrl:ENVIRONMENT.apiBaseUrl+'/personal-info/edit',
  editJobInfoUrl:ENVIRONMENT.apiBaseUrl+'/experience/edit/job',
  editLearningInfoUrl:ENVIRONMENT.apiBaseUrl+'/experience/edit/learning',
  editProjectInfoUrl:ENVIRONMENT.apiBaseUrl+'/projects/edit/project',

  //add urls projects/project/add
  addProjectUrl:ENVIRONMENT.apiBaseUrl+'/projects/project/add',
  addJobUrl:ENVIRONMENT.apiBaseUrl+'/experience/add/job',
  addLearningUrl:ENVIRONMENT.apiBaseUrl+'/experience/add/learning',
  addFileUrl:ENVIRONMENT.apiBaseUrl+'/files/upload',
  addFilesUrl:ENVIRONMENT.apiBaseUrl+'/files/upload/file-List',

  //delete urls
  deleteFileUrl:ENVIRONMENT.apiBaseUrl+'/files/delete',
  deleteJobUrl:ENVIRONMENT.apiBaseUrl+'/experience/delete/job',
  deleteLearningUrl:ENVIRONMENT.apiBaseUrl+'/experience/delete/learning',
  deleteProjectUrl:ENVIRONMENT.apiBaseUrl+'/projects/delete/project',

};
